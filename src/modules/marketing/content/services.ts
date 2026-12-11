import customSoftwareImage from '@/modules/marketing/assets/relay-merch-stock-transfer.webp';
import webAppImage from '@/modules/marketing/assets/relay-ticket-app.webp';
import websiteImage from '@/modules/marketing/assets/relay-festival-website.webp';

import type { ServiceDetail } from '@/modules/marketing/content/detail-page';

export const services: ServiceDetail[] = [
  {
    slug: 'websites',
    title: 'Websites',
    description:
      'Company websites, landing pages and blogs that explain what you do and make it easy for people to get in touch. Built to load quickly and work well on phones.',
    image: websiteImage,
    imageAlt: 'The Relay festival website on a laptop, with a lineup link and a ticket button.',
    theme: 'plain',

    heading: 'Website design and development',
    metaDescription:
      'Plan a new company website or redesign with Techsouq. See how we scope content, lead capture, editing, performance and the move from your old site.',
    intro:
      'We build company websites, landing pages and blogs that help people understand what you offer and take the next step. We plan the content, design the pages and build the site with your team.',
    sections: [
      {
        heading: 'What kind of website do you need?',
        intro:
          'Start with the decision a visitor needs to make. Someone comparing service providers needs different information from someone arriving from an ad for a specific offer.',
        points: [
          {
            title: 'Company websites',
            description:
              'Give each distinct service a place where visitors can see who it’s for, what’s included and how to enquire. Plan which pages your team will update when a service or team member changes.',
          },
          {
            title: 'Landing pages',
            description:
              'Match the promise in a campaign to one offer and one clear action. Decide where the enquiry goes and how your team will tell a useful lead from a form submission.',
          },
          {
            title: 'Blogs and resource libraries',
            description:
              'Agree what editors need to publish regularly, such as guides, updates or downloadable resources. Decide which content needs categories and which can be found through ordinary links.',
          },
        ],
      },
      {
        heading: 'What a website project includes',
        intro:
          'Before design, we agree the pages, who supplies the content and how updates will work. For a redesign, we also map what needs to move from the old site.',
        points: [
          {
            title: 'Content and editing',
            description:
              'Identify the copy, photos and proof points each page needs. If your team wants to publish changes, we agree which fields and page types they can edit.',
          },
          {
            title: 'Search and migration',
            description:
              'Inventory existing pages and important downloads. Keep useful URLs where possible, and give each moved page a relevant destination to check before launch.',
          },
          {
            title: 'Launch checks',
            description:
              'Walk through the site on a phone and with a keyboard. Check that pages remain usable on slower connections, forms reach the right inbox and agreed enquiry events show up in reporting.',
          },
        ],
      },
    ],
    example: {
      heading: 'A redesign that keeps existing enquiries coming in',
      paragraphs: [
        'Imagine a training company whose course pages bring in enquiries, but visitors have to call to ask about dates and group bookings. A first release could keep those course URLs, add dates and common questions to each page, and make the enquiry form carry the course name through to the inbox.',
        'Before launch, the team follows an old course link, submits an enquiry on a phone and checks that the email identifies the right course. Afterwards, they can compare enquiries by course and see whether callers still ask for information the pages were meant to answer.',
      ],
    },
    questions: [
      {
        question: 'Can our team edit the website after launch?',
        answer:
          'Your team can edit the agreed pages and fields when a content management system is part of the scope. Tell us who will publish changes and what they need to edit so we can choose a setup that fits and demonstrate it at handover.',
      },
      {
        question: 'When will you be able to estimate the work?',
        answer:
          'We can estimate once we know the distinct page layouts, content and migration work, and any integrations. Three pages with different needs can take more work than a dozen that share the same layout.',
      },
    ],
    guides: ['website-redesign-seo-checklist', 'website-lead-tracking-plan'],
  },
  {
    slug: 'web-apps',
    title: 'Web apps',
    description:
      'Customer portals, booking systems and dashboards that people log in to and use. We help you decide what the first version needs, then build it so it is easy to use every day.',
    image: webAppImage,
    imageAlt:
      'The Relay ticket app on a phone, with a day pass selected and a weekend pass available.',
    theme: 'tint',

    heading: 'Web app development',
    metaDescription:
      'Build a customer portal, booking system or dashboard with Techsouq. Scope the first workflow, user roles, integrations and what to test before launch.',
    intro:
      'We build browser-based apps for work people do repeatedly, such as checking an order, changing a booking or approving a document. We start with one workflow people can complete from beginning to end.',
    sections: [
      {
        heading: 'Types of web apps we build',
        intro:
          'The first release can usually serve one audience and one frequent task. Write down what starts that task, the decisions people make along the way and what tells them it’s done.',
        points: [
          {
            title: 'Customer portals',
            description:
              'Give customers a place to see status, share files or approve work. Decide where the latest record lives and which colleagues or customer accounts may see it.',
          },
          {
            title: 'Booking systems',
            description:
              'Define what makes a time available, who can change it and how a customer knows the change went through. Include cancellations and the case where two people want the same slot.',
          },
          {
            title: 'Dashboards',
            description:
              'Start with a decision someone makes repeatedly. Agree what each metric means, where it comes from and how recent the data needs to be for that decision.',
          },
        ],
      },
      {
        heading: 'How we scope a first web app release',
        intro:
          'A few screens can hide a lot of rules. We write down the ones that matter before committing to the build.',
        points: [
          {
            title: 'Accounts and permissions',
            description:
              'Agree how users get access, what they can read or change, and what happens when someone leaves. Test with accounts that represent the actual roles, including users who should be refused access.',
          },
          {
            title: 'Integrations and failure states',
            description:
              'Identify which system owns each record and what the app should show if a sync or notification fails. Give the person responsible a way to recognise the problem and follow it up.',
          },
          {
            title: 'Acceptance and rollout',
            description:
              'Define what the first group must be able to do with realistic data. Measure success against the original task, such as fewer status calls or bookings completed without help.',
          },
        ],
      },
    ],
    example: {
      heading: 'A first release for client approvals',
      paragraphs: [
        'Imagine a studio that spends Fridays chasing approvals by email. A first portal could let a project lead publish a proof, invite the named client approver and record their approval or requested changes against that version.',
        'Test what happens when the studio uploads a revision after feedback. The approver should know which version is current, and the studio should still be able to see who approved the previous one. Billing and a general file library can wait if the approval workflow works on its own.',
      ],
    },
    questions: [
      {
        question: 'Do we need a separate mobile app?',
        answer:
          'A browser app can cover many tasks people do on phones. If the work needs reliable offline access, frequent camera use or device-specific notifications, bring that up early so we can test the requirement on the devices people actually use.',
      },
      {
        question: 'Can we keep our current systems?',
        answer:
          'Often, yes. We check whether each system gives us access to the required data and actions. If it doesn’t, a deliberate import or manual handoff may be a better first release than a fragile sync.',
      },
    ],
    guides: ['customer-portal-mvp-scope', 'user-permissions-matrix'],
  },
  {
    slug: 'custom-software',
    title: 'Custom software',
    description:
      'Tools built around the way your business already works. We replace spreadsheets and manual steps, and connect the systems you already use so nothing has to be typed in twice.',
    image: customSoftwareImage,
    imageAlt:
      'A tablet beside folded Relay shirts shows a transfer of 12 tees from the main booth to the east tent.',
    theme: 'mist',

    heading: 'Custom software development',
    metaDescription:
      'Replace manual work, connect existing systems or build an internal tool with Techsouq. Compare options and plan data migration, exceptions and ownership.',
    intro:
      'We build internal tools and integrations around the way your team needs to work. We start by finding where information is retyped, decisions wait on one person or everyday exceptions disappear into inboxes.',
    sections: [
      {
        heading: 'When custom software makes sense',
        intro:
          'Custom software can help when existing tools leave your team with costly manual handoffs or business rules they can’t apply reliably. Walk us through one recent job and one exception so we can see where custom work would pay off.',
        points: [
          {
            title: 'Configure a tool you already have',
            description:
              'If your current software can handle the rules, make the most of it. Include the time staff spend on workarounds, along with licences and setup, when comparing options.',
          },
          {
            title: 'Connect the tools that work',
            description:
              'Keep the systems your team relies on and automate a specific handoff. Agree which one owns the data, how duplicates are recognised and what someone sees if a transfer fails.',
          },
          {
            title: 'Build around specialist rules',
            description:
              'A custom tool can help when quoting, approvals or scheduling need rules your existing software can’t express. Start with the busiest or most error-prone part of the workflow.',
          },
        ],
      },
      {
        heading: 'How we move to the new workflow',
        intro:
          'The new workflow needs a way to take over from the old one. We agree how that will work while defining scope.',
        points: [
          {
            title: 'Data and records',
            description:
              'Review a sample export, decide what to carry forward and rehearse the migration. Check counts and relationships, such as whether each active job is still linked to its customer.',
          },
          {
            title: 'Exceptions and access',
            description:
              'Write down who handles missing data, disputes, overrides and failed updates. Capture the reasons for consequential changes if the team needs to reconstruct a decision later.',
          },
          {
            title: 'Ownership and maintenance',
            description:
              'Agree who controls key accounts, where operating instructions live and who responds to issues after launch. Include maintenance and training when comparing long-term costs.',
          },
        ],
      },
    ],
    example: {
      heading: 'From a shared spreadsheet to a dispatch queue',
      paragraphs: [
        'Imagine a distributor copying orders from emails into a dispatch sheet. Staff use colour to mark missing stock, and a late order change can be lost between shifts. A first tool could import orders from one source and show each job as ready to pick, held for stock or awaiting review.',
        'Staff could correct a held order in a review queue and see who released it. Replaying the same source order should update the matching job without duplicating it. The old sheet can stay available for reference while the team compares counts and checks that no open order was missed.',
      ],
    },
    questions: [
      {
        question: 'Do we need to replace the whole system at once?',
        answer:
          'We can start with one team or handoff. During planning we agree where records are edited during the change and what evidence the team needs before retiring the old workflow.',
      },
      {
        question: 'Can you work with a spreadsheet we already use?',
        answer:
          'Yes. A sample helps us understand its formulas, hidden rules and exceptions. We also ask staff to demonstrate where they edit or double-check the results so the new workflow covers what the file alone can’t show.',
      },
    ],
    guides: ['custom-software-vs-off-the-shelf-cost', 'workflow-automation-checklist'],
  },
];
