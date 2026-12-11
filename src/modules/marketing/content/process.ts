import buildImage from '@/modules/marketing/assets/relay-ticket-testing.webp';
import designImage from '@/modules/marketing/assets/relay-design-proofs.webp';
import planImage from '@/modules/marketing/assets/relay-ticket-flow.webp';

import type { ProcessDetail } from '@/modules/marketing/content/detail-page';

export const processStages: ProcessDetail[] = [
  {
    slug: 'plan',
    title: 'Plan',
    description:
      'We ask what you want to achieve, who will use it and what it has to do. Then we agree what to build first.',
    deliverable: 'An agreed scope',
    image: planImage,
    imageAlt:
      'Two collaborators sketch the steps for a festival ticket on paper: choose, pay and enter.',

    heading: 'Plan your software project',
    metaDescription:
      'See what happens in Techsouq’s planning stage, what to bring to discovery and how we agree the first release, key dependencies and success checks.',
    intro:
      'Techsouq’s planning stage gives your team an agreed scope for a website, web app or custom software project. We look at how the work happens today, who needs a better way to do it and what the first release should prove.',
    sections: [
      {
        heading: 'What to bring to project planning',
        intro:
          'A concrete example gives us a starting point. If the work is still an idea, walk us through what you’d like a customer or colleague to be able to do.',
        points: [
          {
            title: 'One recent example',
            description:
              'Bring an anonymised form, spreadsheet, screenshot or sequence of emails. Walk us through a normal case and an exception, including where someone checks or retypes information.',
          },
          {
            title: 'People who know the work',
            description:
              'Identify someone who does the task, someone affected by the result and the person who can approve the scope. Those can be different people.',
          },
          {
            title: 'Known constraints',
            description:
              'Tell us about fixed dates, existing tools and data, and any access or approval requirements. A rough budget helps us compare options with you.',
          },
        ],
      },
      {
        heading: 'What we agree before design',
        intro:
          'The scope should give you enough detail to explain the first release to a colleague and tell when it has met the agreed goal.',
        points: [
          {
            title: 'An outcome and a release boundary',
            description:
              'Name the users, the task they’ll complete and the most useful outcome to measure. Write down what ships first and which requests are candidates for later.',
          },
          {
            title: 'Risks and dependencies',
            description:
              'Check early assumptions about data quality, integration access and who supplies content. Record the open questions, who owns them and when each needs an answer.',
          },
          {
            title: 'Checks and an estimate',
            description:
              'Write a few examples of acceptable behaviour and agree how the team will review the work. Use what we learn about dependencies and exceptions to estimate the agreed scope.',
          },
        ],
      },
    ],
    example: {
      heading: 'Scope a training company’s first booking release',
      paragraphs: [
        'Imagine a training company that gets repeat calls to change class dates. The team looks at recent requests and finds that most involve an attendee moving to another session of the same course. The first release can focus on rescheduling those bookings for one location.',
        'The scope specifies that a successful change frees the old seat, reserves the new seat and sends the attendee a confirmation. Group transfers still go to staff. The team can compare how many supported changes customers complete themselves with the number that still reach the office.',
      ],
    },
    questions: [
      {
        question: 'Can we start without a finished brief?',
        answer:
          'Yes. Describe the problem, who it affects and one recent example. We can use that to identify who else we should speak to and what needs investigating before there’s a useful brief.',
      },
      {
        question: 'What if an existing tool could solve the problem?',
        answer:
          'We consider it during planning. If it covers the main workflow, we can discuss configuration or a small integration and use the scope to compare those costs with a custom build.',
      },
    ],
    guides: ['customer-portal-mvp-scope', 'custom-software-vs-off-the-shelf-cost'],
  },
  {
    slug: 'design',
    title: 'Design',
    description:
      'We turn the plan into screens you can review. You see how it will look and work, and we revise it with you.',
    deliverable: 'Designs you have approved',
    image: designImage,
    imageAlt: 'Printed ticketing screens with handwritten revisions to the checkout button.',

    heading: 'Design and prototype your product',
    metaDescription:
      'See how Techsouq turns an agreed scope into layouts and prototypes, tests key journeys and reviews design decisions with your team before development.',
    intro:
      'We turn the scope into pages and screens you can try. Reviewing the work with realistic content and tasks helps us find unclear steps and missing decisions before development.',
    sections: [
      {
        heading: 'What you review during design',
        intro:
          'We choose the level of detail that helps answer the current question. An early layout can settle what belongs on a page, while a clickable prototype can show whether the steps feel right in sequence.',
        points: [
          {
            title: 'The path through the task',
            description:
              'See where someone starts, what choices they have and how they know they’re finished. A site visitor might compare services before making an enquiry. A customer in an app might need to resume a part-finished task.',
          },
          {
            title: 'Content on real screens',
            description:
              'Review the headings, labels and examples on mobile and desktop. Try realistic names, long titles and sparse records to see whether the layout still makes sense.',
          },
          {
            title: 'The awkward states',
            description:
              'Review what happens with an empty list, a refused action or a lost connection. Agree what users can do next and what information should remain available.',
          },
        ],
      },
      {
        heading: 'How design reviews and approvals work',
        intro:
          'Try an agreed task from beginning to end and describe the moment you hesitated. Knowing what you expected to happen helps us decide which change will help.',
        points: [
          {
            title: 'Bring the right reviewers',
            description:
              'Include people who know the task and the person who will approve the designs. Where possible, have a likely user try the key journey and watch where they look for answers.',
          },
          {
            title: 'Check accessibility early',
            description:
              'Agree how controls, focus, labels and errors should work. A prototype can surface issues with the design. We check the implemented interactions during the build as well.',
          },
          {
            title: 'Approve the flow and its rules',
            description:
              'Confirm the key screens, wording and states together. Record unresolved questions with an owner so developers know what can be built and what needs another decision.',
          },
        ],
      },
    ],
    example: {
      heading: 'Try a reschedule before writing code',
      paragraphs: [
        'In the training company example, a clickable flow shows the attendee their current booking, lets them pick a new session and asks them to confirm the change. Reviewing a full session helps the team decide how to explain that the current booking is still held and what other dates are available.',
        'Test the flow on a phone with a realistic course name. If attendees think selecting a date has already moved their booking, we can adjust the wording and confirmation step while it’s still easy to change the design.',
      ],
    },
    questions: [
      {
        question: 'Can you work with our existing brand or design system?',
        answer:
          'Yes. Share your guidelines, working files and any components people already use. We’ll review which patterns fit the agreed tasks and where a new layout or component may be needed.',
      },
      {
        question: 'What if a review uncovers a new requirement?',
        answer:
          'We check what it means for the agreed outcome, scope and estimate. Then we decide together whether to include the change, trade it for other work or keep it for a later release.',
      },
    ],
    guides: ['website-accessibility-brief', 'user-permissions-matrix'],
  },
  {
    slug: 'build',
    title: 'Build',
    description:
      'We build it, test it and fix what we find before your customers or team see it. Then we launch it with you.',
    deliverable: 'A working product, live',
    image: buildImage,
    imageAlt:
      'A developer checks a Relay pass on a phone beside a laptop showing two passing ticketing tests.',

    heading: 'Build, test and launch your product',
    metaDescription:
      'See what Techsouq checks during development, how your team reviews a working release, and what to agree for launch, handover and ongoing support.',
    intro:
      'We build the agreed release, show it to your team as it takes shape and use the scope to check what’s ready. Together we decide when people can start using it and who will look after it.',
    sections: [
      {
        heading: 'What we test before launch',
        intro:
          'Before launch, we test the key journeys with representative records and roles. Your team tries the same flows in a test environment and compares the results with the checks agreed in planning.',
        points: [
          {
            title: 'Check everyday work and exceptions',
            description:
              'Follow a normal journey and try realistic interruptions, such as a lost connection or a full session. Check what is saved, who gets notified and what the user sees next.',
          },
          {
            title: 'Check data and integrations',
            description:
              'Verify that records are in the right place, linked to the right people and visible only to the right roles. Rehearse imports, redirects and notifications where they’re part of the release.',
          },
          {
            title: 'Decide what blocks release',
            description:
              'Record expected and actual results for each problem. Agree which fixes must land before launch and what evidence a reviewer needs to confirm each one is resolved.',
          },
        ],
      },
      {
        heading: 'How launch and handover work',
        intro:
          'Before the switch, agree who does each launch task, who can stop or reverse the release and who checks the live result.',
        points: [
          {
            title: 'Prepare the switch',
            description:
              'Pick a release window that suits the business. Where records are moving, agree how you’ll handle changes during the cutover and what recovery looks like if reconciliation fails.',
          },
          {
            title: 'Verify on the live system',
            description:
              'Run the critical journey with suitable production test data. Confirm that the change reached its destination, such as the correct inbox, booking record or reporting view.',
          },
          {
            title: 'Hand over access and instructions',
            description:
              'Confirm who controls the agreed accounts and where release instructions and support contacts live. Walk the person taking over through a task they’ll actually perform.',
          },
        ],
      },
    ],
    example: {
      heading: 'Test what a reschedule changes',
      paragraphs: [
        'For the training company, the team starts with a real-looking test booking and a target session with one seat left. After moving the booking, the old session should regain a seat, the new one should be full and the test inbox should receive a confirmation with the correct date.',
        'Repeat the check with another attendee trying to claim the last seat. If both bookings succeed, there’s a capacity defect to fix and retest before release. At launch, the team can monitor supported changes and calls for help against what they agreed in planning.',
      ],
    },
    questions: [
      {
        question: 'Who decides whether we are ready to go live?',
        answer:
          'We share the test results and discuss any open issues with your designated approver. You can make the release decision together with us using the checks agreed in the scope.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'We agree post-launch responsibilities before the handover, including where to report an issue, who responds and what support is included. Continued maintenance or new work can be scoped around what the team needs.',
      },
    ],
    guides: ['user-acceptance-testing-checklist', 'software-handover-checklist'],
  },
];
