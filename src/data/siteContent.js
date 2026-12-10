export const siteContent = {
  brand: { name: 'FLOW', logo: '/media/flow.png', positioning: 'Helping businesses see where work waits and decide what to change.' },
  navigation: [
    ['Solution', '#solution'], ['Demo', '#demo'], ['Use cases', '#use-cases'],
    ['Industry interest', '#industry'], ['Contact', '#contact'],
  ],
  navAction: 'View demo',
  hero: {
    eyebrow: 'Visual Production Intelligence',
    headline: 'We turn vision', emphasis: 'into data.',
    body: 'From the loading bay to the checkout queue, FLOW turns movement into measurable events. See where work waits and decide what to change.',
    primary: 'How FLOW Vision works',
    status: 'Malaysian startup · PING programme participant',
    poster: '/media/counting-demo.jpg', video: '/media/counting-demo.mp4',
    alt: 'Two animated workers place cartons onto a moving conveyor. Camera overlays mark each worker and give each moving carton a tracking ID. A crossing alert appears as the count increases.',
    caption: 'Counting demo', location: 'Packaging line', mediaType: 'Simulation',
  },
  problem: {
    label: 'Why FLOW exists', title: 'Where does the work stop flowing?',
    story: 'A business moves like a river. An obstruction at one bend changes what reaches everything downstream. On a packing line, that can look like a full table at one station and an operator waiting at the next. By the end of the shift, both tables are clear. The daily total tells you how much you packed. The story of the wait is harder to recover.',
    points: [
      ['Count what leaves', 'Choose a point both shifts recognise, such as the end of the packing belt. A carton crossing it gives everyone the same definition of output.'],
      ['Find the quiet stretch', 'Ten minutes between cartons deserves a closer look. A timestamp gives the supervisor a place to start reviewing the footage.'],
      ['Understand the handoff', 'Watch what happens on either side of the gap. Was the packing table waiting for stock, or was finished work waiting for collection?'],
      ['See whether a change helped', 'If the team changes the collection routine, compare the gaps at the same point on the next shift. That gives the team a way to judge its fix.'],
    ],
  },
  solution: {
    label: 'Our solution', title: 'FLOW Vision', intro: 'Start with a question the people on the floor want answered. Where do finished cartons wait? When does output slow? That question determines where to look and what to measure.',
    steps: [
      ['Choose the event', 'Together, we identify a visible action that matters to the business. In the packaging demo, it is the moment a carton crosses the marked line.'],
      ['Turn movement into a record', 'Follow the ID on a carton as it travels along the belt. When its centre crosses the line, the counter advances once. Each crossing ties a unit of output to a moment in time.'],
      ['Put the evidence to work', 'A gap between crossings tells a supervisor when to look. The footage and the people who worked that shift can help explain what happened and which obstruction to tackle first.'],
    ],
    details: [
      ['What the simulation shows', ['Two workers load cartons onto the conveyor', 'Camera overlays label both workers and track each moving carton by ID', 'The counter advances when the centre of a carton crosses the line']],
      ['Deployment capabilities in development', ['Two-camera operation', 'Worker or station association', 'Live dashboard and notifications', 'Selected evidence storage']],
    ],
    limit: 'The demo counts cartons. Understanding who completed a task takes additional evidence about the handoff.',
  },
  industry: {
    title: 'Who is seeking FLOW Vision?',
    companies: [
      { name: 'NZ Food', logo: '/media/nz-food.png' },
      { name: 'PETRONAS', logo: '/media/petronas.png' },
      { name: 'Doana Food', logo: '/media/doana.jpg' },
    ],
  },
  useCases: {
    label: 'Use cases', title: 'Which decision would better visibility change?',
    intro: 'The examples below start with a decision someone has to make. Each suggests a visible event worth measuring before committing people, space or capital.',
    examples: [
      ['Manufacturing', 'Should we add another packing station?', 'Imagine finished goods building up beside a packing bench. A manager could approve a second bench. But if packed cartons sit waiting for collection, more packing capacity would only fill the same space faster. Compare when cartons leave the bench with when they are collected. That timing helps the team decide whether to trial a different pickup schedule.'],
      ['Logistics', 'Do we need another loading bay?', 'Two vehicles can spend the same hour at a depot for different reasons. One spends most of it waiting for a bay. The other reaches a bay immediately and waits for its load. Recording arrival, docking and departure separately gives a depot manager a way to decide whether to investigate appointment spacing or how loads are prepared.'],
      ['Customer service', 'When would another open counter help?', 'A daily visitor total can hide a queue that forms every lunchtime and clears by two. Count arrivals and service starts in short intervals. A branch manager can compare the busiest intervals with the roster, trial a staggered break and check whether the queue clears sooner on comparable days.'],
    ],
  },
  pilot: {
    title: 'Start with one decision you need to make.',
    intro: 'For a first conversation, bring a recurring delay and the choice it leaves you facing. “Should we move a collection time?” gives us a clearer starting point than a request to measure everything in the building.',
    questions: [
      ['What can we actually observe?', 'Walk through one part of the process with the people who run it. Agree on what marks a start and a finish, whether both events are visible, and what happens when an item doubles back or disappears from view.'],
      ['How will we know the figures are useful?', 'Choose a representative period and compare the observations with a manual sample. Review missed or repeated events together. Agree on how much uncertainty the business can accept for this particular decision.'],
      ['What would we change with the answer?', 'Identify who can act on the finding and a small change they could try. Decide in advance what to compare afterwards, such as time spent waiting for collection across shifts handling a similar volume.'],
    ],
  },
  contact: {
    label: 'Contact', title: 'Where does work slow down in your business?',
    text: 'Tell us about one handoff, queue or count your team struggles to explain. We’ll work with you to identify what a camera could observe and what data would help you make a decision.',
    email: 'abuhuzaifah@flow-ai.biz',
    additionalEmails: [
      'syafri.myunus@flow-ai.biz',
      'haniff.nasir@flow-ai.biz',
      'jamalee.bashah@flow-ai.biz',
    ],
    button: 'Email FLOW', linkedin: '',
  },
}
