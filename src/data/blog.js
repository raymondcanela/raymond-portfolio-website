// Student journal entries in chronological order.
// These entries are written in a more personal, journal-style voice.
const posts = [
  {
    slug: 'first-year',
    number: '01',
    chapter: 'First year',
    category: 'college',
    title: 'Programming foundations and my Turbo C struggle era',
    excerpt:
      'First year felt like getting dropped into a totally new world. It was messy, confusing, funny in hindsight, and probably the year that taught me the most patience.',
    tags: ['C programming', 'Turbo C', 'Foundations', 'Discrete structures'],
    coverImage: {
      src: '/assets/blog/turbo-c-first-year.webp',
      alt: 'Turbo C interface showing a simple Hello C program.',
      caption:
        'A visual that perfectly captures my first-year programming memories: blue screens, C code, and the kind of compiler window that could humble me in seconds.'
    },
    sections: [
      {
        heading: 'Walking into Computer Science for real',
        paragraphs: [
          'I still remember first year as the stage where Computer Science stopped being just an interesting course title and started becoming a real challenge. It was the beginning of everything. The subjects that really defined that year for me were Introduction to Computing, Computer Programming 1, Computer Programming 2, Programming Languages, Discrete Structure 1, and Discrete Structure 2. On paper, those sound clean and formal. In reality, it felt like I had signed up for a long-term relationship with logic, confusion, and a lot of trial and error.',
          'Introduction to Computing gave me the bigger picture. It helped me understand what the field is about and how different parts of computing connect. But the programming subjects were where things got personal. That was where I began learning how to write actual code, how to think through a problem step by step, and how to turn vague ideas into instructions a machine could follow. Discrete Structure 1 and 2 also turned out to be more important than I expected. They trained my brain to think in a more structured and logical way, which helped a lot when programming started getting frustrating.'
        ]
      },
      {
        heading: 'My personal battle with C and Turbo C',
        paragraphs: [
          'If first year had a main villain, it was definitely C language, and Turbo C was its dramatic stage. I had a really hard time with it. I was still learning the basics: variables, loops, conditionals, functions, arrays, input and output, and the general idea that computers only do exactly what you tell them to do. Which sounds reasonable until you realize you accidentally told it the wrong thing because of one tiny typo.',
          'Turbo C felt strict and old-school, and as a beginner, that made every mistake feel extra loud. There were moments when I thought I understood the program, only for the compiler to immediately prove otherwise. I spent a lot of time staring at error messages, retracing my steps, and asking myself why the code refused to cooperate. It was frustrating, but weirdly memorable too. Looking back, that struggle is one of the reasons I respect programming more now. It taught me that coding is not about guessing and hoping for magic. It is about patience, logic, and being willing to fail a few times before things finally click.'
        ]
      },
      {
        heading: 'What first year really gave me',
        paragraphs: [
          'Even if first year felt rough, it gave me the foundation I needed. By the end of it, I was still not some programming genius, but I was no longer someone who panicked every time code appeared on the screen. I had a better sense of how programs are built and how logic supports everything behind the scenes. More importantly, I learned how to keep going even when I felt stuck.',
          'That is probably what I appreciate most about first year now. It was not glamorous. It was not smooth. But it was real. It was the year that taught me how to struggle productively. Honestly, a lot of later subjects made more sense because first year forced me to build discipline early. In a way, it was like being trained by confusion until I slowly became harder to scare.'
        ]
      }
    ],
    takeaway:
      'Foundations are rarely the prettiest part of the journey, but they are the part that keeps everything else standing.'
  },
  {
    slug: 'second-year',
    number: '02',
    chapter: 'Second year',
    category: 'college',
    title: 'Algorithms, logic, and my unexpected Photoshop arc',
    excerpt:
      'Second year was where I started thinking more seriously about how solutions are built, while also unexpectedly having one of my most memorable creative class moments.',
    tags: ['Algorithms', 'Data structures', 'OOP', 'GV101', 'Photoshop'],
    coverImage: {
      src: '/assets/blog/bread-bites-gv101.webp',
      alt: 'Bread Bites business product design board created for a class project.',
      caption:
        'One of my favorite second-year memories: our GV101 business graphic proposal, which made class feel part design challenge, part mini defense, and part survival.'
    },
    sections: [
      {
        heading: 'Second year felt more serious in the best way',
        paragraphs: [
          'By second year, I could feel the shift. I was no longer just trying to survive the basics. This time, the subjects pushed me to think more carefully about structure, efficiency, and how different computing concepts connect. The computer-related subjects that stood out most to me were Data Structures and Algorithms, Object-Oriented Programming, System Fundamentals, Information Assurance and Security 1, Algorithms and Complexity, Automata Theory and Formal Languages, Information Assurance and Security 2, Fundamentals of Information Systems, and Graphics and Visual Computing.',
          'This year felt like the moment when I stopped asking only “How do I make this work?” and started asking “What is the better way to make this work?” Data Structures and Algorithms had a big effect on me because they made me appreciate organization and efficiency. Object-Oriented Programming taught me to think in a more structured way about code. The security and information systems subjects also expanded my view of the field. They reminded me that software exists in a bigger environment, with users, risks, systems, and responsibilities attached to it.'
        ]
      },
      {
        heading: 'Algorithms in one hand, Photoshop in the other',
        image: {
          src: '/assets/blog/breadboard-side-project.webp',
          alt: 'A small breadboard electronics setup with LEDs and wiring.',
          caption:
            'A hands-on tech moment that matched the second-year feeling for me: not everything was pure code, and some activities made computing feel more physical and experimental.'
        },
        paragraphs: [
          'One of the biggest highlights of second year was learning algorithms more seriously. That subject made me realize that solving a problem is not just about arriving at any answer. The path to the answer matters too. I started understanding why some solutions are cleaner, more efficient, or more practical than others. It gave me a better respect for the thinking behind programming, not just the typing part. It also humbled me a little, because there were definitely moments when I thought I had a smart idea, only for the lesson to reveal a much better approach.',
          'At the same time, GV101: Graphics and Visual Computing gave me one of the most memorable experiences of that year. We used Photoshop and made a graphic proposal for a business, which already made the class stand out from my more logic-heavy subjects. Then it became even more memorable because we had what felt like a mini defense for the proposal. That combination of design work, presentation, and technical thinking made the whole experience really fun for me. It was stressful in the way all presentations are stressful, but it also felt rewarding because it pushed me to explain and defend the work instead of just submitting it and disappearing into the shadows.'
        ]
      },
      {
        heading: 'Why second year stayed with me',
        paragraphs: [
          'Second year made me more intentional. It taught me that Computer Science is not just about knowing syntax or making code compile. It is about how you think, how you organize ideas, and how you present a solution. Algorithms sharpened my problem-solving mindset. Object-oriented programming made me more aware of structure. Security and information systems reminded me that technology carries responsibility. GV101 reminded me that technology can also be creative, visual, and surprisingly presentation-heavy.',
          'If first year was the season of panic and adjustment, second year felt more like the season of growth. I started feeling less like an outsider looking into the field and more like someone who was slowly finding his own place in it. Also, I learned that a class involving Photoshop can still make your heartbeat rise if there is a defense waiting at the end.'
        ]
      }
    ],
    takeaway:
      'The best solutions are not only correct. They are also thoughtful, organized, and clear enough to explain to other people.'
  },
  {
    slug: 'third-year',
    number: '03',
    chapter: 'Third year',
    category: 'college',
    title: 'Systems thinking, Figma prototypes, VMs, and an unexpected pause',
    excerpt:
      'Third year was the point where I started seeing software as a whole system, not just a set of classes or code files. It also became one of the most personal chapters of my journey.',
    tags: ['Systems analysis', 'DFD', 'Figma', 'Virtual machines', 'Web design'],
    coverImage: {
      src: '/assets/blog/figma-prototype-third-year.webp',
      alt: 'Figma workspace showing an application prototype screen.',
      caption:
        'A screenshot from one of the prototype-design moments that made third year memorable for me. It was one of the times I felt the planning side of software come alive visually.'
    },
    sections: [
      {
        heading: 'The year when everything started connecting',
        paragraphs: [
          'Third year felt bigger than the years before it. The subjects were less about isolated programming exercises and more about full systems, user experience, infrastructure, and how different parts of technology interact. The computer-related subjects I remember most from this stage were Systems Integration, Architecture and Organization, Information Management, IT Infrastructure and Network Technologies, Intelligent Systems, Operating Systems, Human Computer Interaction 1, Networks and Communications, Application Development and Emerging Technologies, and Parallel and Distributed Computing.',
          'What made this year special was that the pieces started connecting. Systems Integration and Information Management made me think about processes and data flow. Operating Systems, Architecture and Organization, and Networks and Communications helped me understand more of what happens underneath the software we build. Human Computer Interaction made me think more carefully about how a user experiences a system, not just whether the system technically works. It felt like my view of Computer Science was expanding in multiple directions at once.'
        ]
      },
      {
        heading: 'EFDs, DFDs, prototypes, and trying virtual machines',
        paragraphs: [
          'One of the most important things I learned during third year was working with ideas like EFD and DFD. Those concepts may sound formal, but they changed the way I think. They taught me that before you start building a system, you need to understand how information moves, how processes connect, and what the structure looks like from a higher level. In other words, third year taught me that “just code it” is not always the smartest starting point.',
          'Another highlight was making a Figma prototype of our own website. I genuinely enjoyed that part because it let me think in a more creative but still practical way. Designing a prototype made me think about layout, user flow, and how the final system should feel before it even existed as a working site. Around that same stage, I also got to try virtual machines, which was honestly a cool experience. There is something weirdly satisfying about working inside another environment and realizing how useful that can be for testing or experimenting without messing up your main setup. It felt like one of those moments when the tech world becomes even more interesting the deeper you go.'
        ]
      },
      {
        heading: 'The semester that got interrupted',
        paragraphs: [
          'The latter half of the second semester took a very unexpected turn because I got into a motorcycle accident, and because of that, I had to stop. That part of my journey is important to me because it changed everything. Up to that point, third year already felt intense in an academic way. But after the accident, the challenge stopped being just about requirements and deadlines. It became something more personal: learning how to pause, recover, and accept that not every chapter moves at the pace you originally planned.',
          'It was a hard experience, but it also gave me perspective. Third year taught me a lot about systems, design, and technical thinking, but it also taught me something about resilience. Progress is not always smooth. Sometimes life forces you to stop, and you have to trust that stopping for a while does not erase the progress you already made. That lesson stayed with me just as much as the technical ones did.'
        ]
      }
    ],
    takeaway:
      'Good systems need planning, but real growth also comes from learning how to continue after an unexpected pause.'
  },
  {
    slug: 'fourth-year',
    number: '04',
    chapter: 'Fourth year',
    category: 'college',
    title: 'OJT mode, thesis mode, and the final stretch',
    excerpt:
      'Fourth year feels like standing in the space between school and the real world. It is stressful, exciting, and probably the most grounded stage of my journey so far.',
    tags: ['OJT', 'Thesis', 'TaskUp', 'Final year'],
    coverImage: {
      src: '/assets/blog/taskup-dashboard-fourth-year.webp',
      alt: 'TaskUp dashboard interface for a supervisor workspace.',
      caption:
        'A snapshot from our thesis prototype. Seeing ideas turn into a real interface made fourth year feel much more real for me.'
    },
    sections: [
      {
        heading: 'Why fourth year feels different',
        paragraphs: [
          'Fourth year has a completely different energy from the earlier parts of college. At this point, it no longer feels like I am only studying concepts inside a classroom. Now I am applying them in more practical settings, and the work feels more connected to what comes after graduation. The two biggest things shaping this stage of my life are my on-the-job training and our thesis project, and together they make this year feel both exhausting and meaningful.',
          'This final stage feels like the part where everything gets tested. The programming lessons, the systems concepts, the analysis work, and the teamwork all start showing up in more realistic situations. It still has the usual academic pressure, of course, but it feels more purposeful now. Instead of just asking “How do I pass this subject?” I am more often asking “How do I do this properly?”'
        ]
      },
      {
        heading: 'Living through OJT and thesis at the same time',
        paragraphs: [
          'For my OJT, I have been doing hands-on work related to technical support, troubleshooting, documentation, hardware maintenance, and other company tasks. That experience has been important because it shows me the practical side of IT work. It is one thing to understand ideas in school and another thing entirely to deal with real equipment, real users, and real situations where the work actually matters to someone else.',
          'At the same time, thesis has become a major part of my fourth-year life. Our project, TaskUp, has been teaching me how complex it is to plan and design a system properly. It is not just about building screens or writing features. It involves identifying the actual problem, understanding users, organizing requirements, planning the workflow, and making sure the whole system makes sense as a complete solution. Some days it feels exciting. Some days it feels overwhelming. Most days it feels like both at once, which is probably the most honest summary I can give.'
        ]
      },
      {
        heading: 'How I see this final stage now',
        paragraphs: [
          'More than anything, fourth year feels like proof that the earlier years really mattered. The first-year struggles with C, the second-year logic and design classes, and the third-year systems thinking all built up to this point. I can feel those earlier lessons showing up again, just in more serious forms. That is a satisfying feeling, even when the workload gets heavy.',
          'I still do not pretend to have everything figured out. But I do feel more direction now. Fourth year makes me think less like someone who is only studying and more like someone preparing to build, contribute, and keep improving beyond school. The finish line is finally visible, which is both motivating and slightly terrifying in the most fourth-year way possible.'
        ]
      }
    ],
    takeaway:
      'The final year is where lessons stop feeling separate and start becoming part of real work and real direction.'
  },
  {
    slug: 'ojt-first-weeks',
    number: '05',
    chapter: 'OJT · Weeks 1–4',
    category: 'ojt',
    title: 'Learning the workplace',
    excerpt:
      'The first few weeks of OJT felt like stepping into a more practical version of everything I had been learning in school.',
    tags: ['Orientation', 'Hardware', 'Troubleshooting'],
    coverImage: {
      src: '/assets/blog/ojt-group-photo.jpg',
      alt: 'Group photo during on-the-job training.',
      caption:
        'A snapshot from my OJT days. Beyond the technical work, this part of the journey also came with people, routines, and memories that made the experience feel real.'
    },
    sections: [
      {
        heading: 'Getting used to the environment',
        paragraphs: [
          'My OJT at Digital Automated Systems Inc. began with orientation, familiarization, and learning how an actual workplace moves from day to day. During the first two weeks, I got introduced to the company profile, workplace procedures, tools, team structure, system environment, and cybersecurity rules. It may sound simple, but those first steps mattered because they gave me a better idea of how technical work fits into a real organization.',
          'I also helped organize digital and printed documents and spent time becoming more familiar with computers, monitors, and printers. Basic printer maintenance and ink refilling were part of the experience too. It might not sound glamorous, but that was exactly the point: OJT started teaching me that practical IT work often lives in the details people overlook.'
        ]
      },
      {
        heading: 'Moving from observation to actual support work',
        paragraphs: [
          'By weeks three and four, I started doing more support-related tasks. I helped identify issues in programs used by the company, assisted with troubleshooting PCs, and documented the steps involved in solving certain problems. It felt like the beginning of shifting from just learning how things work to actively helping keep things working.',
          'What stood out to me most was how important it is to be methodical. In school, it is easy to think of troubleshooting as just “find the bug and fix it.” In actual work, you need to observe, narrow down the cause, test carefully, and make sure your actions do not create new problems. That mindset became one of the most useful parts of the experience.'
        ]
      },
      {
        heading: 'My takeaway from the first month',
        paragraphs: [
          'The first weeks of OJT reminded me that technical skill is only one part of the job. Communication, patience, proper documentation, and professionalism matter just as much. It also made me appreciate how many little tasks are involved in keeping day-to-day operations smooth.',
          'In a more personal sense, the first month made me feel like I was finally stepping into a more realistic version of the field I had been studying for years. It was a nice feeling, even if it also came with the usual “don’t mess this up” energy.'
        ]
      }
    ],
    takeaway:
      'Professional growth starts with learning how to observe carefully, support responsibly, and treat even small tasks seriously.'
  },
  {
    slug: 'ojt-data-documentation',
    number: '06',
    chapter: 'OJT · Weeks 5–8',
    category: 'ojt',
    title: 'Keeping information organized',
    excerpt:
      'This stage of OJT made me appreciate how much value there is in good records, clear documentation, and careful data handling.',
    tags: ['Databases', 'Inventory', 'Documentation'],
    sections: [
      {
        heading: 'Working with records and data',
        paragraphs: [
          'During weeks five and six, I helped maintain the company database for employee IDs and assisted with tasks involving data entry, queries, backups, and ICT inventory records. This part of the training felt especially relevant to me because it connected directly to things I had learned in school about information systems and data management.',
          'What I started noticing more clearly was how important accuracy is. A small mistake in a record can turn into a much bigger problem later, especially if other people rely on that information. Handling data in a real setting made the responsibility feel more concrete. It was no longer just an exercise or sample table inside a classroom activity.'
        ]
      },
      {
        heading: 'Learning through documentation',
        paragraphs: [
          'In weeks seven and eight, the work shifted more toward requirements gathering and documenting the applications installed and used by the company. This showed me that understanding a system is not only about using it. Sometimes the bigger challenge is explaining it clearly enough that another person can understand its purpose, scope, and role in the workflow.',
          'Documentation taught me patience in a different way. It forced me to slow down, pay attention, and organize information logically. I also realized that good documentation is one of those things people only fully appreciate when it is missing.'
        ]
      },
      {
        heading: 'Why this phase mattered to me',
        paragraphs: [
          'This part of my OJT matched my interests well because it reinforced how important reliable data and organized systems are. It made me think more seriously about backend and data-related work, especially the parts people do not always see but absolutely rely on.',
          'Personally, it also reminded me that being useful in tech does not always mean doing flashy things. Sometimes it means helping information stay accurate, accessible, and understandable. That is quieter work, but it matters a lot.'
        ]
      }
    ],
    takeaway:
      'Organized information is a form of support. When data and documentation are reliable, the whole system becomes easier to trust.'
  },
  {
    slug: 'ojt-troubleshooting',
    number: '07',
    chapter: 'OJT · Weeks 9–12',
    category: 'ojt',
    title: 'Finding the root cause',
    excerpt:
      'The later weeks of OJT were the most hands-on for me, and they taught me how important it is to verify a fix instead of stopping at the first sign of success.',
    tags: ['Technical support', 'Maintenance', 'Testing'],
    sections: [
      {
        heading: 'Hands-on technical support',
        paragraphs: [
          'During weeks nine and ten, I worked on several technical support tasks, including Canon G1010 printer maintenance, ink refilling, printhead replacement, and counter resets. I also helped install signal boosters and troubleshoot system units and monitors. This phase felt more active and more hands-on, which made it both challenging and satisfying.',
          'I learned that similar symptoms can come from completely different causes. A device might look like it has one obvious issue, but the actual reason can be somewhere else entirely. That made me appreciate the value of checking carefully before jumping to conclusions or replacing parts too quickly.'
        ]
      },
      {
        heading: 'Software troubleshooting and verification',
        paragraphs: [
          'In weeks eleven and twelve, I helped troubleshoot documentation software used by the company. That involved identifying the cause of malfunctions, updating dependencies, and testing the features afterward. This part of the experience reminded me that software fixes need confirmation. Just because one visible error is gone does not automatically mean the whole system is okay.',
          'Testing after a fix gave me a better appreciation for validation. You have to make sure the original issue is resolved and that nothing else was accidentally affected along the way. It sounds obvious, but actually doing it builds a different kind of discipline.'
        ]
      },
      {
        heading: 'What I carried from this stage',
        paragraphs: [
          'These later OJT weeks tied together hardware support, software troubleshooting, and documentation in a way that made the work feel complete. The tools and situations changed, but the basic reasoning stayed the same: observe the issue, narrow down the cause, make the fix, and verify the result.',
          'I think that mindset is one of the most useful things I got from OJT. It is not just for support work. It is also helpful in development, debugging, and problem solving in general.'
        ]
      }
    ],
    takeaway:
      'Do not stop at the first fix that seems to work. The real goal is confidence that the problem is actually solved.'
  },
  {
    slug: 'final-reflection',
    number: '08',
    chapter: 'Final reflection',
    category: 'reflection',
    title: 'Still learning, still building',
    excerpt:
      'Looking back, my Computer Science journey has been a mix of struggle, growth, interruptions, small wins, and the gradual feeling that I am finding my direction.',
    tags: ['Reflection', 'Career', 'Growth'],
    sections: [
      {
        heading: 'Looking back at the whole journey',
        paragraphs: [
          'When I look back on my years as a Computer Science student, I do not just remember subjects and projects. I remember the feeling of learning how to think differently. I remember first-year confusion, second-year growth, third-year perspective, and fourth-year pressure with a clearer sense of direction. Each stage had its own struggles, but each one also added something important to the way I now approach technology and problem solving.',
          'The journey was not perfectly smooth, and I think that is part of what makes it real. There were moments of frustration, moments of progress, and moments where life itself interrupted the plan. But even the difficult parts ended up contributing something valuable to how I think and who I am becoming.'
        ]
      },
      {
        heading: 'What school and OJT both taught me',
        paragraphs: [
          'Academic work taught me the theories, structures, and technical foundations. OJT showed me the practical side: the importance of reliability, communication, documentation, and careful support work. Together, they gave me a more complete picture of what working in tech can actually look like.',
          'I also learned that not every important lesson comes from a big project. Sometimes it comes from debugging one small issue, documenting a process clearly, or simply being patient enough to solve a problem properly. Those quieter lessons are the ones I think I will carry longest.'
        ]
      },
      {
        heading: 'Where I want to go next',
        paragraphs: [
          'Right now, I feel especially drawn to data engineering, backend development, and cloud computing. I like the idea of building systems that are reliable, organized, and useful even when the work is happening behind the scenes. The more I learn, the more I realize that I enjoy the side of tech that makes everything else run more smoothly.',
          'This blog is a record of where I have been so far, but it is also a reminder that I am still in progress. I am still learning, still building, and still figuring out what kind of work I want to keep growing into. For now, I am grateful that this journey, even with its detours and stress, has given me both direction and stories worth writing down.'
        ]
      }
    ],
    takeaway:
      'Growth is not always loud. Sometimes it is just the quiet accumulation of lessons that slowly shape your direction.'
  }
];

export default posts;

// Shared route metadata is used by the app and static page generator.
export const blogRoutes = [
  ['blog', 'Blog — My Computer Science Journey', 'A student journal covering four years of Computer Science, on-the-job training and reflection.'],
  ['blog/about', 'About the Blog', 'About Raymond Canela, a Computer Science student, and the purpose of this student journal.'],
  ['blog/contact', 'Blog Contact', 'Contact Raymond Canela about his Computer Science journey, projects and professional interests.'],
  ...posts.map(post => ['blog/' + post.slug, post.title, post.excerpt]),
];

// Matches the selected category and case-insensitive search text.
export function getVisiblePosts(category, query) {
  const search = query.trim().toLowerCase();

  return posts.filter(post => {
    const matchesCategory = category === 'all' || post.category === category;
    const searchableText = [
      post.title,
      post.chapter,
      post.excerpt,
      ...post.tags,
      ...post.sections.flatMap(section => [section.heading, ...section.paragraphs])
    ].join(' ').toLowerCase();

    return matchesCategory && searchableText.includes(search);
  });
}
