import { cover } from '../lib/covers/frame.ts';
import { rows } from '../lib/covers/rows.ts';

export default cover({
  title: 'Choose your Webflow handover',

  body: rows({
    rows: [
      { title: 'Your Workspace', detail: 'Change agency', result: 'Keep Webflow' },
      {
        title: 'Static copy',
        detail: 'Existing guides only',
        result: 'Keep guides and files',
        tone: 'glass',
      },
      {
        title: 'New workflow',
        detail: 'Staff add guides',
        result: 'Publish off Webflow',
        tone: 'ink',
      },
    ],
  }),
});
