import { type NextRequest, NextResponse } from 'next/server';
import { RecaptchaEnterpriseServiceClient } from '@google-cloud/recaptcha-enterprise';

const recaptchaClient = new RecaptchaEnterpriseServiceClient({
  ...(process.env.GOOGLE_CLIENT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY && {
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      projectId: process.env.GOOGLE_PROJECT_ID,
    }),
});

async function createAssessment({
  projectID = process.env.GOOGLE_PROJECT_ID,
  recaptchaKey = process.env.GOOGLE_RECAPTCHA_KEY,
  token,
  recaptchaAction = 'contact_form',
}: {
  projectID?: string;
  recaptchaKey?: string;
  token: string;
  recaptchaAction?: string;
}) {
  if (!projectID) {
    throw new Error('Recaptcha failed due to no project_id');
  }
  const projectPath = recaptchaClient.projectPath(projectID);

  const request = {
    assessment: {
      event: {
        token: token,
        siteKey: recaptchaKey,
      },
    },
    parent: projectPath,
  };

  const [response] = await recaptchaClient.createAssessment(request);

  if (!response.tokenProperties?.valid) {
    console.log(
      `The CreateAssessment call failed because the token was: ${response.tokenProperties?.invalidReason}`
    );
    return null;
  }

  if (response.tokenProperties.action === recaptchaAction) {
    console.log(`The reCAPTCHA score is: ${response.riskAnalysis?.score}`);
    response.riskAnalysis?.reasons?.forEach((reason) => {
      console.log(reason);
    });

    return response.riskAnalysis?.score;
  } else {
    console.log(
      'The action attribute in your reCAPTCHA tag does not match the action you are expecting to score'
    );
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    // Verify reCAPTCHA token
    if (!data.token) {
      return NextResponse.json(
        { ok: false, error: 'reCAPTCHA token is missing' },
        { status: 400 }
      );
    }

    const score = await createAssessment({ token: data.token });

    if (score === null || score === undefined || score < 0.5) {
      console.log('reCAPTCHA validation failed or score too low:', score);
      return NextResponse.json(
        { ok: false, error: 'reCAPTCHA validation failed' },
        { status: 400 }
      );
    }

    // In a real app, send email or store in DB here.
    console.log('[contact] message received', data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Error handling contact form:', e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
