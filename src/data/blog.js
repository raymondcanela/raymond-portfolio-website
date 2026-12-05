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
  }
];

export default posts;

// Shared route metadata is used by the app and static page generator.
export const blogRoutes = [
  ['blog', 'Blog — My Computer Science Journey', 'A student journal covering four years of Computer Science.'],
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
