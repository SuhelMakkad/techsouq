import { cover } from '../lib/covers/frame.ts';
import { branch } from '../lib/covers/branch.ts';

export default cover({
  title: 'A plan for every old URL.',
  subtitle: 'Make the decision before the redesign goes live.',
  note: 'Review the content. Map the URLs. Test the deployed result.',

  body: branch({
    start: { title: 'Existing URL', detail: 'What happens to it?' },
    options: [
      { title: 'Keep', detail: 'Same address, same purpose' },
      { title: 'Move', detail: '301 or 308 to the new location' },
      { title: 'Merge', detail: '301 or 308 to a relevant combined page' },
      { title: 'Remove', detail: '404 or 410 if there is no replacement' },
    ],
  }),
});
