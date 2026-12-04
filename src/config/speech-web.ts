/** Speech tracker web app (editing lives there; My Health only reads). */
export const SPEECH_WEB_URL = process.env.NEXT_PUBLIC_SPEECH_WEB_URL ?? 'http://127.0.0.1:3010';
export const SPEECH_WEB_SPEECH_THERAPY_URL = `${SPEECH_WEB_URL}/speech-therapy`;
export const SPEECH_WEB_TUBE_FEED_URL = `${SPEECH_WEB_URL}/tube-feed`;
