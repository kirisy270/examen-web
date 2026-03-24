import { use, useState } from 'react'
import './App.css'
import { Button } from '@headlessui/react';

function App() {
  const data = {

    // -------------------------
    // HOME
    // -------------------------

    aboutMe_part1: `I am a PhD researcher studying complex systems through agent-based modeling and simulation. However, teaching, is my Ikigai, it is driven by a deep commitment to helping students grow beyond what they thought possible.`,

    aboutMe_part2: `It is not an accessory to my work — it is its foundation and its energy. Research sharpens my thinking; the classroom gives it meaning. And as a developer, I turn ideas into clean, reliable software built to last.`,

    overview: [
      { number: new Date().getFullYear() - 2017, label: 'Years experience' },
      { number: '800+', label: 'Students taught' },
      { number: '20+', label: 'Topics' }
    ],

    experiences: [
      { year: '2026 – Present', role: 'Consultant', org: 'Independent', desc: 'Advising, teaching, on a much more singular level for all societies, and developing scalable solutions' },
      { year: '2021 – 2026', role: 'Study Coordinator | Back-end developer', org: "HEI Madagascar (Haute École d'Informatique), Antananarivo", desc: 'Responsible of studies, permanent teacher for 5 different topics, as well as some back-end development on the school management app' },
      { year: '2024', role: 'PhD in Computer Science', org: 'Université de Fianarantsoa', desc: 'A self-founded PhD on modeling complex systems, between the university of Fianarantsoa, and CIRAD, Montpellier, titled: Accounting for norms in agent-based modeling' },
      { year: '2017 – 2020', role: 'Teacher', org: "ESMIA (École Supérieure de Management et d'Informatique appliquée), Antananarivo", desc: 'Taught over 14 different topics from first years to Master degree. Mentoring students from small projects to technical ones' }
    ],

    homeCourses: [
      { tag: 'Development', title: 'Web Development Fundamentals', mode: 'Online', duration: '8 weeks' },
      { tag: 'Translation', title: 'Technical Translation Masterclass', mode: 'Hybrid', duration: '6 weeks' },
      { tag: 'Research', title: 'Academic Writing & Methodology', mode: 'Offline', duration: '10 weeks' },
    ],

    // -------------------------
    // COURSES
    // -------------------------

    courses: [
      { id: 1, title: 'Javascript for beginners', description: 'Javascript made easy as your first language. This video walks you through the basic mechanism of algorithms, loops, conditions, functions, JS modules, unit tests, and modern syntax perfect for starters', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 120000, level: 'beginner', language: 'en', technologies: ['javascript'] },
      { id: 2, title: 'Java for beginners', description: 'A simple course for true beginners in Java. Learn OOP fundamentals: classes, objects, encapsulation, inheritance, polymorphism, abstraction to understand the basics of Java.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 220000, level: 'beginner', language: 'en', technologies: ['java'] },
      { id: 3, title: 'Relational Databases for beginners', description: 'Understand how relational databases really work. This course introduces tables, primary keys, foreign keys, constraints, normalization, ER diagrams, and SQL basics.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 180000, level: 'beginner', language: 'fr', technologies: ['sql'] },
      { id: 4, title: 'Git & Version Control Essentials', description: 'Master Git from scratch. Learn repositories, commits, branches, merging, rebasing, resolving conflicts, and collaborating with remote repositories like GitHub.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 95000, level: 'beginner', language: 'en', technologies: [] },
      { id: 5, title: 'Operating Systems Fundamentals', description: 'Discover how operating systems manage processes, memory, files, threads, and scheduling. Understand the difference between user space and kernel space, concurrency basics.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 200000, level: 'beginner', language: 'fr', technologies: [] },
      { id: 6, title: 'Technical English for Developers', description: 'Improve your English for the tech world. Learn essential vocabulary for programming, documentation, meetings, presentations, and job interviews.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 85000, level: 'beginner', language: 'mg', technologies: [] },
      { id: 7, title: 'Professional French Communication', description: 'Strengthen your French for academic and professional environments. Focus on formal writing, presentations, technical explanations, and clear structured arguments.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 80000, level: 'beginner', language: 'mg', technologies: [] },
      { id: 8, title: 'SEO Fundamentals for Web Developers', description: 'Learn how search engines work and how to optimize websites for visibility. Cover keywords, technical SEO, performance optimization, metadata, and structured data.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 150000, level: 'intermediate', language: 'en', technologies: ['javascript'] },
      { id: 9, title: 'Spring Boot for Backend Development', description: 'Build modern REST APIs with Spring Boot. Learn dependency injection, controllers, services, JPA, security basics, validation, and scalable backend architecture.', creationDate: new Date('2026-01-01'), thumbnail: 'https://picsum.photos/400', price: 250000, level: 'advanced', language: 'fr', technologies: ['java'] },
    ],

    // -------------------------
    // TESTIMONIALS
    // -------------------------

    testimonials: [
      { id: 1, role: 'student', rating: 5, description: 'A precious aid, a light shining upon every step of my journey', author: 'Soa Mariaka, Promotion Mpamakilay, HEI (2021-2024)', thumbnail: 'https://picsum.photos/200' },
      { id: 2, role: 'student', rating: 5, description: 'An inspiring mentor who transforms complex concepts into clear and structured knowledge. The discipline and rigor I learned here shaped the way I approach every technical challenge today.', author: 'Faniry Keziah, Promotion Mpamakilay, HEI (2022-2025)', thumbnail: 'https://picsum.photos/200' },
      { id: 3, role: 'student', rating: 5, description: 'More than courses, it was a mindset shift. Learning how to think structurally about databases and algorithms changed my confidence as a developer.', author: 'Ando Ramanantsoa, Promotion Avotra, HEI (2021-2024)', thumbnail: 'https://picsum.photos/200' },
      { id: 4, role: 'student', rating: 4, description: 'The emphasis on fundamentals — Git, SQL, system design — prepared me for real-world projects. Every assignment felt practical and meaningful.', author: 'Dinasoa Ratsimba, Promotion Avotra, HEI (2022-2025)', thumbnail: 'https://picsum.photos/200' },
      { id: 5, role: 'student', rating: 5, description: 'Demanding but fair. The standards were high, yet the support was constant. I learned discipline, autonomy, and how to truly understand what I build.', author: 'Judicael Randrianjato, Promotion Mpamakilay, HEI (2021-2024)', thumbnail: 'https://picsum.photos/200' },
      { id: 6, role: 'collaborator', rating: 5, description: 'From algorithm storytelling to backend architecture, every lesson connected theory with practice. It pushed me to go beyond just "making it work."', author: 'Mayah Andriatsitohaina, Promotion Avotra, HEI (2023-2026)', thumbnail: 'https://picsum.photos/200' },
      { id: 7, role: 'collaborator', rating: 4, description: 'The way operating systems and databases were taught made abstract concepts concrete. I now approach technical problems with clarity and structure.', author: 'Axel, Promotion Mpamakilay, HEI (2022-2025)', thumbnail: 'https://picsum.photos/200' },
      { id: 8, role: 'collaborator', rating: 5, description: 'Beyond coding, I gained professional communication skills and technical English confidence. That made a real difference during internships.', author: 'Tolojanahary Randrambelo, Promotion Avotra, HEI (2023-2026)', thumbnail: 'https://picsum.photos/200' },
      { id: 9, role: 'collaborator', rating: 5, description: 'The rigor in project reviews and exam preparation pushed me to exceed my limits. It was challenging, but it prepared me for industry expectations.', author: 'Fiantso Harena, Promotion Mpamakilay, HEI (2021-2024)', thumbnail: 'https://picsum.photos/200' },
      { id: 10, role: 'collaborator', rating: 4, description: 'A rare combination of technical depth and pedagogical clarity. Working alongside Tokimahery elevated the quality of everything we built together.', author: 'Ravo Rakotondrabe', thumbnail: 'https://picsum.photos/200' },
      { id: 11, role: 'customer', rating: 5, description: 'The translation work delivered was precise, fast, and culturally nuanced. Exactly what our project needed.', author: 'Hery Andriantsoa', thumbnail: 'https://picsum.photos/200' },
      { id: 12, role: 'customer', rating: 5, description: 'We hired Tokimahery to consult on our backend architecture. The recommendations were pragmatic and immediately actionable.', author: 'Lalaina Rasolofo', thumbnail: 'https://picsum.photos/200' },
      { id: 13, role: 'customer', rating: 4, description: 'Professional, responsive, and thorough. The deliverables exceeded our expectations in both quality and timeliness.', author: 'Miora Randriamihaja', thumbnail: 'https://picsum.photos/200' },
      { id: 14, role: 'customer', rating: 5, description: 'Tokimahery helped us untangle a legacy codebase that had been holding us back for years. Clear roadmap, clean execution.', author: 'Njaka Rakotomalala', thumbnail: 'https://picsum.photos/200' },
      { id: 15, role: 'customer', rating: 5, description: 'From scoping to delivery, the whole process was smooth and transparent. I would not hesitate to work together again.', author: 'Sitraka Andriamanantena', thumbnail: 'https://picsum.photos/200' },
    ],

    // -------------------------
    // BLOG
    // -------------------------

    posts: [
      { id: 1, title: 'Join me at HEI', description: "Since 2021, I have been a part of HEI - Haute École d'Informatique, from the ground up, and until its evolution, struggles, and first students, I have been there, and it was a lot of fun.", creationDate: new Date('2026-03-08'), thumbnail: 'https://picsum.photos/400', tags: ['education', 'HEI'] },
      { id: 2, title: 'Teaching Databases the Right Way', description: "Too many students jump directly into ORMs without understanding relational thinking. In my courses, we start with normalization, constraints, and real SQL joins before touching any abstraction layer. Strong foundations create confident engineers.", creationDate: new Date('2026-01-12'), thumbnail: 'https://picsum.photos/400', tags: ['databases', 'SQL', 'education'] },
      { id: 3, title: 'Why Git Is a Survival Skill', description: "Version control is not optional. I teach Git before advanced frameworks because collaboration, clean commit history, and conflict resolution are what make or break real-world software projects.", creationDate: new Date('2026-02-03'), thumbnail: 'https://picsum.photos/400', tags: ['git', 'software-engineering', 'education'] },
      { id: 4, title: 'Building a Secure Exam Platform', description: "Designing a live exam platform with strict tab-focus control and paste restrictions pushed me to combine pedagogy and engineering. Fair assessment requires both technical precision and educational clarity.", creationDate: new Date('2026-03-19'), thumbnail: 'https://picsum.photos/400', tags: ['svelte', 'typescript', 'assessment'] },
      { id: 5, title: 'Operating Systems: From Theory to Practice', description: "Processes, threads, memory management — these concepts only make sense when students experiment with them. I prioritize simulations and real concurrency problems to make operating systems tangible.", creationDate: new Date('2026-04-08'), thumbnail: 'https://picsum.photos/400', tags: ['operating-systems', 'computer-science', 'education'] },
      { id: 6, title: 'Spring Boot Beyond CRUD', description: "Teaching Spring Boot is not about generating controllers. It is about architecture: layered design, validation, security, JPA relationships, and writing backend systems that remain maintainable years later.", creationDate: new Date('2026-05-27'), thumbnail: 'https://picsum.photos/400', tags: ['spring-boot', 'java', 'backend'] },
      { id: 7, title: 'Technical English Is a Career Lever', description: "Reading documentation, writing clear README files, and communicating ideas internationally are critical skills for developers. Integrating technical English into IT training unlocks global opportunities.", creationDate: new Date('2026-07-14'), thumbnail: 'https://picsum.photos/400', tags: ['english', 'career', 'education'] },
      { id: 8, title: 'SEO for Engineers', description: "SEO is not just marketing. It is structured HTML, accessibility, performance optimization, and semantic clarity. Developers who understand search engines build better web applications.", creationDate: new Date('2026-09-02'), thumbnail: 'https://picsum.photos/400', tags: ['seo', 'web-development', 'performance'] },
      { id: 9, title: 'Narrative-Driven Programming Exercises', description: "I design algorithm problems with storytelling elements while keeping strict technical constraints. Students engage more deeply, and still practice loops, accumulators, edge cases, and structured thinking.", creationDate: new Date('2026-11-18'), thumbnail: 'https://picsum.photos/400', tags: ['algorithms', 'pedagogy', 'education'] },
    ],

    youtubeVideos: [
      { id: 'cdWNlGD_FzQ', title: 'Counter App with Pharo' },
      { id: 'cfS4XP4bBEk', title: 'Build a DSL with Pharo' },
      { id: 'Ut2aeuFc2KY', title: 'My keyboard addiction' }
    ],

    archives: [
      { label: 'January 2026', slug: '2026-01', count: 2 },
      { label: 'February 2026', slug: '2026-02', count: 1 },
    ],

    // -------------------------
    // RESEARCH
    // -------------------------

    papers: [
      { id: 1, title: 'Automatic Generation of Thematic Maps Using Multi-Agent Systems', abstract: 'This paper presents an approach to automating the generation of thematic maps through multi-agent systems. Agents collaborate to process, interpret, and spatially organize geographic data, reducing the manual effort typically required in cartographic workflows. The system is demonstrated and evaluated within the GAMA simulation platform.', publishedDate: new Date('2024-11-01'), journal: 'GAMA Days 2024', authors: ['I. H. Maminiaina', 'H. Rakotonirainy', 'J. Dinaharison', 'T. Ramarozaka', 'A. Razafinimaro'], tags: ['multi-agent systems', 'cartography', 'GAMA'], url: 'https://hal.science/hal-04890215v1/file/Gama_days_2024_Maminiaina.pdf', pdfUrl: 'https://hal.science/hal-04890215v1/file/Gama_days_2024_Maminiaina.pdf' },
      { id: 2, title: 'Prise en compte des normes dans les comportements des agents', abstract: "Cette thèse de doctorat explore comment les normes sociales et organisationnelles peuvent être intégrées dans les comportements des agents autonomes. Elle propose un cadre formel permettant aux agents de percevoir, interpréter et respecter des normes dans des environnements multi-agents complexes, avec des applications en simulation sociale et en systèmes distribués.", publishedDate: new Date('2024-01-01'), journal: 'Université de Fianarantsoa — Thèse de doctorat en Informatique', authors: ['T. Ramarozaka'], tags: ['multi-agent systems', 'norms', 'PhD thesis'], url: 'https://agritrop.cirad.fr/610658/1/THESE%20Tokimahery%20FINALE.pdf', pdfUrl: 'https://agritrop.cirad.fr/610658/1/THESE%20Tokimahery%20FINALE.pdf' },
      { id: 3, title: 'Extending Partial-Order Planning to Account for Norms in Agent Behavior', abstract: 'This paper proposes an extension of partial-order planning to integrate normative constraints into agent behavior. By incorporating norms directly into the planning process, agents can reason about socially acceptable action sequences while still achieving their goals. The approach is evaluated in the context of multi-agent simulations and discussed within the European Social Simulation community.', publishedDate: new Date('2022-09-01'), journal: 'Conference of the European Social Simulation Association, Springer Nature Switzerland', authors: ['T. Ramarozaka', 'J. P. Müller', 'H. L. Rakotonirainy'], tags: ['multi-agent systems', 'norms', 'planning'], url: 'https://edepot.wur.nl/641647#page=144', pdfUrl: 'https://edepot.wur.nl/641647#page=144' },
    ],

  };

  let [page, setCount] = useState("Collab");
  let [price, setPrice] = useState(0)
  let [price2, setPrice2] = useState(300000)



  const valeView = data.overview.map(vale =>
    <div className='flex flex-col'>
      <p className='text-[#991b1b] '>{vale.number}</p>
      <p className='text-[#a8a29e] text-[2.5vh]'>{vale.label}</p>
    </div>
  )
  const CoursOnOffline = data.homeCourses.map(apprentissage =>
    <div className='flex flex-col p-4 md:p-[1.5vh] w-[90%] md:w-1/5 gap-4 md:gap-[2vh] bg-white rounded-[15px] hover:shadow-lg transition-shadow p7:w-[85%]'>

      <p className={`w-fit px-3 py-1 text-[1.6vh] md:text-[2vh] rounded-[15px] text-white ${apprentissage.tag === "Development" ? "bg-[#991b1b]" :
        apprentissage.tag === "Translation" ? "bg-black" :
          apprentissage.tag === "Research" ? "bg-gray-500" : "bg-gray-400"
        }`}>
        {apprentissage.tag}
      </p>
      <h2 className='text-[2.5vh] md:text-[3vh] font-bold leading-tight'>
        {apprentissage.title}
      </h2>
      <div className='flex flex-row justify-between border-t-[1px] md:border-t-2 border-gray-200 pt-[2vh] mt-auto'>
        <p className='text-[1.8vh] text-gray-500'>{apprentissage.mode}</p>
        <p className='text-[1.8vh] text-gray-500'>{apprentissage.duration}</p>
      </div>
    </div>
  )
  const exp = data.experiences.map(expe =>
    <div className='flex flex-col border-[#f9f6f1] border-l-[2px] pl-[2vw] pb-[2vh]  md:w-[40%] gap-[2vh] p7:w-[80%] hover:border-[#991b1b]'>
      <p className='text-[#991b1b]'>{expe.year}</p>
      <h4>{expe.role}</h4>
      <p className='text-[2vh] text-[#a8a29e]'>{expe.org}</p>
      <p className='text-[2.5vh]'>{expe.desc}</p>
    </div>
  )


  let tab = data.posts;
  let newtab = [];
  let div = [];
  let compteur = 0;


  const Ecran = window.innerWidth <= 412;
  const taillePage = Ecran ? 3 : 5;

  for (let index = 0; index < tab.length; index++) {
    div.push(tab[index]);
    compteur++;

    if (compteur === taillePage || index === tab.length - 1) {
      newtab.push(div);
      div = [];
      compteur = 0;
    }
  }
  let [langueHumain, setlangueHumain] = useState("all");
  let [languageProgrammation, setlanguageProgrammation] = useState("all")
  let [level, setlevel] = useState("all")
  let [read, setreading] = useState("")
  let [emailTape, setEmailTape] = useState("");
  let [subscribe, setSubscribe] = useState("");
  let [Parametre, setParametre] = useState("");

  function mailNecessaire() {
    if (emailTape.endsWith("@gmail.com")) {
      setSubscribe(emailTape);
      alert("Merci pour votre abonnement !");
    } else {
      alert("Le mail est incorrect (doit finir par @gmail.com)");
    }
  }

  let choixfiltre = data.courses.filter(passoire => {
    let langue = languageProgrammation == "all" || passoire.technologies.includes(languageProgrammation);
    let langueH = langueHumain == "all" || passoire.language == langueHumain;
    let leveling = level == "all" || passoire.level == level;
    const min = Math.min(price, price2);
    const max = Math.max(price, price2);

    let conditionPrix = passoire.price >= min && passoire.price <= max;
    let conditionSearch =
      passoire.technologies.some(ele => ele.toLowerCase().startsWith(read.toLowerCase())) ||
      passoire.language.toLowerCase().startsWith(read.toLowerCase()) ||
      passoire.level.toLowerCase().startsWith(read.toLowerCase()) ||
      passoire.title.toLowerCase().includes(read.toLowerCase());

    return langue && langueH && leveling && conditionPrix && conditionSearch;
  })




  const [choixPagination, setChoixPagination] = useState(0);


  function pagination() {
    if (choixPagination == 0) {
      return (
        <div className='flex row gap-[2vw] mt-[2vh]'>
          <button onClick={() => setChoixPagination(0)} className='p-[1vw] rounded-[15px] text-[#991b1b] bg-[white] border-[1px] border-[#991b1b] hover:bg-[#991b1b] hover:text-[white] '>
            1
          </button>
          <button onClick={() => setChoixPagination(1)} className='p-[1vw] rounded-[15px] text-[#991b1b] bg-[white] border-[1px] border-[#991b1b] hover:bg-[#991b1b] hover:text-[white] '>
            2
          </button>
        </div>
      )
    }
    if ((choixPagination > 0) && (choixPagination != newtab.length - 1)) {
      return (
        <div className='flex row gap-[2vw] mt-[2vh]'>
          <button onClick={() => setChoixPagination(choixPagination - 1)} className='p-[1vw] rounded-[15px] text-[#991b1b] bg-[white] border-[1px] border-[#991b1b] hover:bg-[#991b1b] hover:text-[white] '>{choixPagination}</button>
          <button onClick={() => setChoixPagination(choixPagination)} className='p-[1vw] rounded-[15px] text-[#991b1b] bg-[white] border-[1px] border-[#991b1b] hover:bg-[#991b1b] hover:text-[white] '>{choixPagination + 1}</button>
          <button onClick={() => setChoixPagination(choixPagination + 1)} className='p-[1vw] rounded-[15px] text-[#991b1b] bg-[white] border-[1px] border-[#991b1b] hover:bg-[#991b1b] hover:text-[white] '>{choixPagination + 2}</button>
        </div>
      )
    }
    if (choixPagination == newtab.length - 1) {
      return (
        <div className='flex row gap-[2vw] mt-[2vh]'>
          <button onClick={() => setChoixPagination(choixPagination - 1)} className='p-[1vw] rounded-[15px] text-[#991b1b] bg-[white] border-[1px] border-[#991b1b] hover:bg-[#991b1b] hover:text-[white] '>
            {choixPagination}
          </button>
          <button onClick={() => setChoixPagination(choixPagination)} className='p-[1vw] rounded-[15px] text-[#991b1b] bg-[white] border-[1px] border-[#991b1b] hover:bg-[#991b1b] hover:text-[white] '>
            {newtab.length}
          </button>
        </div>
      )
    }
  }
  const postes = newtab[choixPagination].map((pub, index) => (
    <div key={index} className='flex flex-col md:flex-row gap-4 md:gap-[1vw] p-4 md:p-[1vw] shadow-[0_4px_15px_rgba(255,219,219,0.5)] rounded-[15px] bg-white w-full'>
      <img
        src={pub.thumbnail}
        alt={pub.title}
        className='w-full md:w-[15vw] h-[200px] md:h-[15vw] object-cover rounded-[15px]'
      />

      <div className='flex flex-col gap-2 md:gap-[1vh] flex-1'>
        <h3 className='text-[#991b1b] text-[2.5vh] md:text-[3vh] font-bold leading-tight'>
          {pub.title}
        </h3>
        <p className='text-xs text-gray-400'>
          {pub.creationDate.toLocaleDateString("fr-FR")}
        </p>
        <p className='text-gray-600 text-[1.8vh] md:text-[2vh] line-clamp-3 md:line-clamp-none'>
          {pub.description}
        </p>
        <div className='flex flex-row flex-wrap gap-2 mt-auto pt-2'>
          {pub.tags.map((tag, i) => (
            <p key={i} className='text-white text-[1.4vh] md:text-[1.8vh] px-3 py-1 bg-[#91DDFF] rounded-full font-medium'>
              {tag}
            </p>
          ))}
        </div>
      </div>
    </div>
  ));
  const collaborateur = data.testimonials.filter(student => student.role === "collaborator")

  const customer = data.testimonials.filter(student => student.role === "customer")

  const éleves = data.testimonials.filter(student => student.role === "student")

  const collaborateurCadres = collaborateur.map((student, index) => (
    <div key={index} className='flex flex-col p-6 w-full md:w-[30vw] bg-white rounded-[15px] relative hover:shadow-[0_0_5px_grey] mb-4'>
      <p className='text-wrap pb-4 text-[1.8vh] md:text-[2vh] text-gray-500'>
        {student.description}
      </p>
      <div className='flex flex-row gap-4 border-t-2 border-gray-100 pt-4'>
        <img src={student.thumbnail} alt="" className='w-12 h-12 rounded-full object-cover' />
        <div className='flex flex-col'>
          <p className='text-[1.8vh] md:text-[2vh] font-bold'>{student.author}</p>
          <p className='text-gray-400 text-sm'>{student.role}</p>
        </div>
      </div>
    </div>
  ));
  const customerCadres = customer.map((student, index) => (
    <div key={index} className='flex flex-col p-6 w-full md:w-[20vw] bg-[#f9f6f1] rounded-[15px] relative hover:shadow-[0_0_5px_grey] mb-4'>

      <div className='flex gap-1 mb-4'>
        <i className={student.rating > 0 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 1 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 2 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 3 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 4 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
      </div>

      <p className='text-wrap pb-4 text-[1.8vh] md:text-[2vh] text-gray-600'>
        {student.description}
      </p>

      <div className='flex flex-row gap-4 mt-auto'>
        <div className=' border-[#991b1b] pb-1'>
          <img src={student.thumbnail} alt="" className='w-12 h-12 rounded-full object-cover' />
        </div>
        <div className='flex flex-col'>
          <p className='text-[1.8vh] md:text-[2vh] font-bold'>{student.author}</p>
          <p className='text-gray-500 text-sm'>{student.role}</p>
        </div>
      </div>
    </div>
  ));

  const élevesCadres = éleves.map((student, index) => (
    <div key={index} className='flex flex-col p-6 w-full md:w-[20vw] bg-[#f9f6f1] rounded-[15px] relative hover:shadow-[0_0_5px_grey] mb-4'>
      <div className='flex flex-row gap-4 mb-4'>
        <div className='border-b-2 border-[#991b1b] pb-1'>
          <img src={student.thumbnail} alt="" className='w-12 h-12 rounded-full object-cover' />
        </div>
        <div className='flex flex-col'>
          <p className='text-[1.8vh] md:text-[2vh] md:w-[70vw]font-bold'>{student.author}</p>
          <p className='text-gray-500 text-sm'>{student.role}</p>
        </div>
      </div>

      <p className='text-wrap pb-8 text-[0.5vh] p7:text-[1.5vh] md:text-[2vh] text-gray-600 '>
        {student.description}
      </p>

      <div className='flex gap-1 absolute bottom-4 left-6'>
        <i className={student.rating > 0 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 1 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 2 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 3 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
        <i className={student.rating > 4 ? "fa-solid fa-star text-[#991b1b]" : "fa-solid fa-star text-gray-300"}></i>
      </div>
    </div>
  ));

  const papier = data.papers.map((taratasy, index) => (
    <div key={index} className='p-6 w-full md:w-[70%] hover:shadow-lg rounded-[15px] border border-gray-100 mb-6 bg-white transition-all'>

      <div className='flex flex-col md:flex-row justify-between pb-4 gap-4'>
        <div className='flex flex-wrap gap-2'>
          {taratasy.tags.map((tageo, i) => (
            <p key={i} className='px-3 py-1 rounded-full bg-[#e5e7eb] text-gray-500 text-[1.4vh] font-medium uppercase'>
              {tageo}
            </p>
          ))}
        </div>
        <div className='text-gray-400 text-[1.6vh] font-mono'>
          {taratasy.publishedDate.toLocaleDateString("fr-FR")}
        </div>
      </div>

      <h3 className='pb-3 text-[2.2vh] md:text-[3vh] font-bold text-gray-800 leading-tight'>
        {taratasy.title}
      </h3>

      <ul className='list-none flex flex-wrap gap-x-4 gap-y-2 pb-4 italic'>
        {taratasy.authors.map((auteur, i) => (
          <li key={i} className='text-gray-500 text-[1.6vh] border-r border-gray-300 pr-4 last:border-none'>
            {auteur}
          </li>
        ))}
        <li className='text-[#991b1b] text-[1.6vh] font-semibold'>
          {taratasy.journal}
        </li>
      </ul>

      <p className='pb-4 mb-4 border-b border-gray-200 text-gray-600 text-[1.8vh] leading-relaxed text-justify'>
        {taratasy.abstract}
      </p>

      <a
        href={taratasy.pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className='text-[#991b1b] font-bold hover:underline inline-flex items-center gap-2'
      >
        READ PDF <span className="text-xl">→</span>
      </a>
    </div>
  ));

  const cours = choixfiltre.map((services, index) => (
    <div key={index} className='flex flex-col rounded-[15px] w-full md:w-[23%] bg-white shadow-sm hover:shadow-md transition-shadow mb-6 md:mb-0'>

      <div className={Parametre == "" ? 'relative w-full aspect-video md:h-auto' : 'hidden'}>
        <img src={services.thumbnail} alt={services.title} className='w-full h-full object-cover rounded-t-[15px]' />

        <div className='flex flex-row gap-2 absolute top-2 left-2'>
          <p className='w-fit px-3 py-1 bg-white/90 text-[1.4vh] font-bold rounded-full shadow-sm'>{services.language}</p>
          {services.technologies.length !== 0 && (
            <p className='w-fit px-3 py-1 bg-gray-600/90 text-white text-[1.4vh] rounded-full'>{services.technologies}</p>
          )}
        </div>

        <p className={`absolute bottom-0 right-0 px-3 py-1 text-white font-bold text-[2vh]  shadow-md ${services.level === "beginner" ? "bg-[#2ECC71]" :
          services.level === "intermediate" ? "bg-[#F1C40F]" :
            services.level === "advanced" ? "bg-[#E74C3C]" : "bg-gray-400"
          }`}>
          {services.level}
        </p>
      </div>

      <div className='p-4 flex flex-col gap-2'>
        <h2 className='text-[#991b1b] text-lg font-bold line-clamp-1'>{services.title}</h2>
        <h3 className='text-gray-900 font-black'>MGA {services.price}</h3>
        <p className='text-[1.8vh] text-gray-500 line-clamp-3 h-[5vh]'>{services.description}</p>

        <div className='flex flex-row justify-end gap-2 mt-4'>
          <button className='px-4 py-2 bg-white border border-red-600 text-red-600 text-xs font-bold rounded-xl hover:bg-red-50 transition-colors'>
            Learn more
          </button>
          <button
            className='px-4 py-2 bg-[#991b1b] border-none text-white text-xs font-bold rounded-xl shadow-sm active:scale-95 transition-transform'
            onClick={() => { AjoutPanier(services); setbtnPanier(""); }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  ));

  function AjoutPanier(nouveauCours: any) {
    let AjoutPanier = {
      nom: nouveauCours.title,
      prix: nouveauCours.price
    }
    let panier: any = JSON.parse(localStorage.getItem("MonPanier") || "[]");

    if (panier.every((e: any) => e.nom != AjoutPanier.nom)) {
      panier.push(AjoutPanier);
      localStorage.setItem("MonPanier", JSON.stringify(panier));
      alert("Ajouté !");
    } else {
      alert("Déjà dans le panier");
    }
  }

  function viderPanier(sujet: any) {
    sujet = JSON.parse(localStorage.getItem("MonPanier") || "[]");
    sujet = []
    localStorage.setItem("MonPanier", JSON.stringify(sujet));
    alert("vous avez videé votre panier")
  }

  let panier = JSON.parse(localStorage.getItem("MonPanier") || "[]")
  function Exclusion(leReclu: any) {
    let integrer = panier.filter((lesIntégrer: any) => lesIntégrer.nom != leReclu.nom);
    localStorage.setItem("MonPanier", JSON.stringify(integrer))
    alert(leReclu.nom + "a été enlever du panier")
    setbtnPanier("")
  }

  let nbrAchat = JSON.parse(localStorage.getItem("MonPanier") || "[]").length;
  let totalPrix = 0

  // let nomService = JSON.parse(localStorage.getItem("MonPanier")||"[]").map((serv:any)=>serv.nom)
  let prixService = JSON.parse(localStorage.getItem("MonPanier") || "[]").map((prx: any) => prx.prix)

  for (let i = 0; i < prixService.length; i++) {
    totalPrix = totalPrix + prixService[i];
  }


  let [btnPanier, setbtnPanier] = useState("");

  const FiltresContenuP7 = (
    <div className='flex flex-col md:flex-row gap-6 p-6 bg-[#e5e7eb] md:bg-transparent rounded-[15px] items-center md:justify-evenly w-full'>

      <div className='flex flex-col items-center'>
        <p className='text-[1.8vh] text-gray-500 pb-2 uppercase tracking-wider'>Language</p>
        <div className='flex flex-row bg-white md:bg-transparent rounded-[15px] shadow-sm md:shadow-none p-1'>
          <img className='h-8 w-auto px-2 opacity-60 hover:opacity-100 cursor-pointer' src="MLG.png" alt="MG" onClick={() => setlangueHumain("mg")} />
          <img className='h-8 w-auto px-2 opacity-60 hover:opacity-100 cursor-pointer' src="FR.png" alt="FR" onClick={() => setlangueHumain("fr")} />
          <img className='h-8 w-auto px-2 opacity-60 hover:opacity-100 cursor-pointer' src="USA.png" alt="EN" onClick={() => setlangueHumain("en")} />
        </div>
      </div>

      <div className='flex flex-col items-center w-full md:w-auto'>
        <p className='text-[1.8vh] text-gray-500 pb-2 uppercase'>Technologie</p>
        <select
          value={languageProgrammation}
          onChange={(e) => setlanguageProgrammation(e.target.value)}
          className="w-[80%] md:w-auto rounded-full border p-2 bg-white"
        >
          <option value="alltech">All technologies</option>
          <option value="javascript">Javascript</option>
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="php">PHP</option>
        </select>
      </div>

      <div className='flex flex-col items-center w-full md:w-auto'>
        <p className='text-[1.8vh] text-gray-500 pb-2 uppercase'>Levels</p>
        <select
          value={level}
          onChange={(e) => setlevel(e.target.value)}
          className="w-[80%] md:w-auto rounded-full border p-2 bg-white"
        >
          <option value="all">All levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <div className='flex flex-col items-center w-full md:w-64'>
        <p className='text-[1.8vh] text-gray-500'>PRICE RANGE:
          <span className='text-[#991b1b] font-bold'> {price} - {price2} AR</span>
        </p>
        <input type="range" min="0" max="300000" step="1000" value={price} onChange={(e) => setPrice(parseInt(e.target.value))} className="w-full accent-[#991b1b]" />
        <input type="range" min="0" max="300000" step="1000" value={price2} onChange={(e) => setPrice2(parseInt(e.target.value))} className="w-full accent-[#991b1b]" />
      </div>

      <div className='flex flex-col items-center w-full md:w-auto'>
        <p className='text-[1.8vh] text-gray-500 pb-2'>Search</p>
        <input type="text" placeholder='Keywords...' onChange={(e) => setreading(e.target.value)} className='p-2 rounded-[15px] border w-[80%] md:w-auto' />
      </div>

      <button
        className='text-gray-500 hover:text-[#991b1b] font-bold transition-colors uppercase text-xs mt-4 md:mt-0'
        onClick={() => { setPrice(0); setPrice2(300000); setlanguageProgrammation("alltech"); setlangueHumain("all"); setlevel("all"); setreading(""); }}
      >
        Clear All
      </button>
    </div>
  )
  if (page === "research") {
    return (
      <>
        <nav className="sticky flex row w-full justify-between items-center bg-[#991b1b] ">
          <div className='flex flex-row items-center'>
            <img src="logo.png" alt="" className="md:h-[10vh] w-auto p7:h-[5vh] " />
            <i className="fa-solid fa-bars text-white text-[5vh] p7:text-[3vh] md:hidden cursor-pointer"
              onClick={() => setParametre(Parametre === "" ? "affiche" : "")}>
            </i>
            {Parametre !== "" && (
              <>
                <div className="fixed inset-0 bg-black/50  md:hidden" onClick={() => setParametre("")}></div>
                <ul className='fixed top-0 left-0 h-full w-[70%] bg-[#991b1b] z-50 flex flex-col items-start p-10 gap-8 list-none text-white shadow-2xl animate-slide-in'>
                  <li className="self-end text-2xl mb-4" onClick={() => setParametre("")}>✕</li>
                  <li onClick={() => { setCount(""); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Home</li>
                  <li onClick={() => { setCount("blog"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Blog</li>
                  <li onClick={() => { setCount("course"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Course</li>
                  <li onClick={() => { setCount("testimonials"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Testimonials</li>
                  <li onClick={() => { setCount("research"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Research</li>
                  <li onClick={() => { setCount("Collab"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Collab</li>
                </ul>
              </>
            )}
          </div>
          <ul className='hidden md:flex flex-row w-[35%] items-center justify-between list-none text-[white] p7:hidden'>
            <li onClick={() => setCount("")} className='cursor-pointer'>Home</li>
            <li onClick={() => setCount("blog")} className='cursor-pointer'>Blog</li>
            <li onClick={() => setCount("course")} className='cursor-pointer'>Course</li>
            <li onClick={() => setCount("testimonials")} className='cursor-pointer'>Testimonials</li>
            <li onClick={() => setCount("research")} className='cursor-pointer'>Research</li>
            <li onClick={() => setCount("Collab")} className='cursor-pointer'>Collaboration</li>
          </ul>
          <div className='flex row w-[20%] justify-start '>
            <input className="bg-[#991b1b] border-none p7:hidden" type="text" placeholder='Search anything...' />
            <div className='relative inline-block'>
              <i className="fa-solid fa-basket-shopping text-[white] md:text-[5vh] text-[5vh] p7:text-[3vh]" onClick={() => { btnPanier === "" ? setbtnPanier("affiche") : setbtnPanier("") }}></i>
              {nbrAchat > 0 && (
                <p className='absolute top-[-0.5vh] right-[-1vw] bg-[white] text-[#991b1b] text-[1.5vh] font-bold px-1.5 rounded-full min-w-[2.5vh] h-[2.5vh] flex items-center justify-center '>
                  {nbrAchat}
                </p>
              )}
            </div>

            {btnPanier != "" && (
              <div className='flex flex-col p-[2vh] absolute  
              gap-[2vh] md:top-[11vh] right-[2vw] bg-[white] 
              rounded-[15px] shadow-[0_0_5px_grey] md:w-[25%] 
              p7:w-[50%] p7:top-[7vh] p7:'>



                <div className='flex flex-row justify-between items-center border-b pb-2'>
                  <p className=''>Your cart</p>
                  {nbrAchat > 0 && (
                    <button
                      className='text-gray-400 hover:text-red-600 font-bold border-none bg-transparent'
                      onClick={() => { viderPanier(panier); setbtnPanier(""); }}
                    >
                      ✕
                    </button>
                  )}
                </div>


                {nbrAchat === 0 && (
                  <div className='flex flex-col items-center justify-center py-6 text-gray-400'>

                    <h4 className='text-sm'>Your cart is empty</h4>
                  </div>
                )}


                <div className='flex flex-col gap-3'>
                  {nbrAchat > 0 && panier.map((s: any) => (
                    <div key={s.id} className='flex flex-row justify-between items-center bg-gray-50 p-2 rounded-lg'>
                      <p className='text-[1.8vh] text-gray-700 font-medium p7:line-clamp-1'>{s.nom}</p>
                      <div className='flex flex-row items-center gap-3'>
                        <p className='font-bold text-sm text-[#991b1b]'>{s.prix} AR</p>
                        <i
                          className="fa-solid fa-trash text-gray-400 hover:text-red-700 cursor-pointer"
                          onClick={() => Exclusion(s)}
                        ></i>
                      </div>
                    </div>
                  ))}
                </div>

                {nbrAchat > 0 && (
                  <div className='flex flex-col pt-4 mt-2'>
                    <div className='flex flex-row justify-between items-center pb-4'>
                      <p className='text-[2vh] font-bold text-[#a8a29e]'>TOTAL</p>
                      <p className='text-lg font-bold text-[#991b1b]'>{totalPrix} AR</p>
                    </div>
                    <button className='text-white py-3 bg-[#991b1b] w-full border-none rounded-xl font-bold hover:bg-red-800 transition-colors shadow-md'>
                      CONFIRM ORDER
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
        <main className='flex flex-col items-center w-full py-12 md:py-[8vh] gap-6 md:gap-[3vh] bg-[#f9f6f1] px-6'>

          <div className='flex flex-row items-center gap-3'>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
            <p className='text-gray-500 text-[1.6vh] md:text-[2vh] font-bold tracking-[0.2em]'>ACADEMIC WORK</p>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
          </div>

          <h1 className='text-center text-[4vh] md:text-[6vh] font-bold w-[90%] md:w-[45%] leading-tight'>
            Research <span className='text-[#991b1b]'>papers</span>
          </h1>

          <p className='text-gray-500 text-[1.8vh] md:text-[2.2vh] w-[95%] md:w-[50%] text-center leading-relaxed font-light'>
            My academic work focuses on multi-agent systems and normative frameworks,
            exploring how autonomous agents coordinate through norms and social structures
            in complex, distributed environments.
          </p>

        </main>
        <section className='flex flex-col mt-[5vh]  items-center gap-[2vw]'>
          {papier}
        </section>
        <footer className='flex flex-col items-center bg-[#991b1b] py-12 md:py-[6vh] mt-[5vh] gap-6 md:gap-[3vh] px-6 text-center w-full'>

          <h1 className='text-white text-[4vh] md:text-[5vh] font-bold'>
            Intersted in collaborating?
          </h1>

          <p className='text-white/90 text-[1.8vh] md:text-[2vh] w-[90%] md:w-[45%] leading-relaxed'>
            Open to co-authoring peer review and academic consulting engagements

          </p>

          <div className='flex flex-col md:flex-row gap-4 md:gap-[1.5vw] w-full md:w-auto items-center mt-2'>
            <button onClick={() => setCount("Collab")} className='border-2 border-white w-[85%] md:w-fit rounded-full bg-transparent px-8 py-3 md:px-[2vw] md:py-[1vh] text-white font-bold hover:bg-white hover:text-[#991b1b] transition-all active:scale-95'>
              GET IN TOUCH
            </button>

          </div>

        </footer>
      </>
    )
  }
  if (page === "testimonials") {
    return (
      <>
        <nav className="sticky flex row w-full justify-between items-center bg-[#991b1b] ">
          <div className='flex flex-row items-center'>
            <img src="logo.png" alt="" className="md:h-[10vh] w-auto p7:h-[5vh] " />
            <i className="fa-solid fa-bars text-white text-[5vh] p7:text-[3vh] md:hidden cursor-pointer"
              onClick={() => setParametre(Parametre === "" ? "affiche" : "")}>
            </i>
            {Parametre !== "" && (
              <>
                <div className="fixed inset-0 bg-black/50  md:hidden" onClick={() => setParametre("")}></div>
                <ul className='fixed top-0 left-0 h-full w-[70%] bg-[#991b1b] z-50 flex flex-col items-start p-10 gap-8 list-none text-white shadow-2xl animate-slide-in'>
                  <li className="self-end text-2xl mb-4" onClick={() => setParametre("")}>✕</li>
                  <li onClick={() => { setCount(""); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Home</li>
                  <li onClick={() => { setCount("blog"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Blog</li>
                  <li onClick={() => { setCount("course"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Course</li>
                  <li onClick={() => { setCount("testimonials"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Testimonials</li>
                  <li onClick={() => { setCount("research"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Research</li>
                  <li onClick={() => { setCount("Collab"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Collaboration</li>
                </ul>
              </>
            )}
          </div>
          <ul className='hidden md:flex flex-row w-[35%] items-center justify-between list-none text-[white] p7:hidden'>
            <li onClick={() => setCount("")} className='cursor-pointer'>Home</li>
            <li onClick={() => setCount("blog")} className='cursor-pointer'>Blog</li>
            <li onClick={() => setCount("course")} className='cursor-pointer'>Course</li>
            <li onClick={() => setCount("testimonials")} className='cursor-pointer'>Testimonials</li>
            <li onClick={() => setCount("research")} className='cursor-pointer'>Research</li>
            <li onClick={() => setCount("Collab")} className='cursor-pointer'>Collaboration</li>
          </ul>
          <div className='flex row w-[20%] justify-start '>
            <input className="bg-[#991b1b] border-none p7:hidden" type="text" placeholder='Search anything...' />
            <div className='relative inline-block'>
              <i className="fa-solid fa-basket-shopping text-[white] md:text-[5vh] text-[5vh] p7:text-[3vh]" onClick={() => { btnPanier === "" ? setbtnPanier("affiche") : setbtnPanier("") }}></i>
              {nbrAchat > 0 && (
                <p className='absolute top-[-0.5vh] right-[-1vw] bg-[white] text-[#991b1b] text-[1.5vh] font-bold px-1.5 rounded-full min-w-[2.5vh] h-[2.5vh] flex items-center justify-center '>
                  {nbrAchat}
                </p>
              )}
            </div>

            {btnPanier != "" && (
              <div className='flex flex-col p-[2vh] absolute  
              gap-[2vh] md:top-[11vh] right-[2vw] bg-[white] 
              rounded-[15px] shadow-[0_0_5px_grey] md:w-[25%] 
              p7:w-[50%] p7:top-[7vh] p7:'>



                <div className='flex flex-row justify-between items-center border-b pb-2'>
                  <p className=''>Your cart</p>
                  {nbrAchat > 0 && (
                    <button
                      className='text-gray-400 hover:text-red-600 font-bold border-none bg-transparent'
                      onClick={() => { viderPanier(panier); setbtnPanier(""); }}
                    >
                      ✕
                    </button>
                  )}
                </div>


                {nbrAchat === 0 && (
                  <div className='flex flex-col items-center justify-center py-6 text-gray-400'>

                    <h4 className='text-sm'>Your cart is empty</h4>
                  </div>
                )}


                <div className='flex flex-col gap-3'>
                  {nbrAchat > 0 && panier.map((s: any) => (
                    <div key={s.id} className='flex flex-row justify-between items-center bg-gray-50 p-2 rounded-lg'>
                      <p className='text-[1.8vh] text-gray-700 font-medium'>{s.nom}</p>
                      <div className='flex flex-row items-center gap-3'>
                        <p className='font-bold text-sm text-[#991b1b]'>{s.prix} AR</p>
                        <i
                          className="fa-solid fa-trash text-gray-400 hover:text-red-700 cursor-pointer"
                          onClick={() => Exclusion(s)}
                        ></i>
                      </div>
                    </div>
                  ))}
                </div>

                {nbrAchat > 0 && (
                  <div className='flex flex-col pt-4 mt-2'>
                    <div className='flex flex-row justify-between items-center pb-4'>
                      <p className=' text-[2vh]  font-bold text-[#a8a29e]'>TOTAL</p>
                      <p className='text-lg font-bold text-[#991b1b]'>{totalPrix} AR</p>
                    </div>
                    <button className='text-white py-3 bg-[#991b1b] w-full border-none rounded-xl font-bold hover:bg-red-800 transition-colors shadow-md'>
                      CONFIRM ORDER
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
        <main className='flex flex-col items-center w-full py-12 md:py-[8vh] gap-6 md:gap-[3vh] bg-[#f9f6f1] px-6'>

          <div className='flex flex-row items-center gap-3'>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
            <p className='text-gray-500 text-[1.6vh] md:text-[2vh] font-bold tracking-[0.2em]'>SOCIAL PROOF</p>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
          </div>
          <h1 className='text-center text-[4vh] md:text-[6vh] font-bold w-[90%] md:w-[40%] leading-tight'>
            What people <span className='text-[#991b1b]'>say</span>
          </h1>
          <p className='text-gray-500 text-[1.8vh] md:text-[2.2vh] w-[95%] md:w-[45%] text-center leading-relaxed'>
            Hundreds of students, collaborators, and clients have trusted Tokimahery's expertise.
            Here's what they have to say.
          </p>

        </main>
        <section >
          <div className='w-full flex flex-col pt-[7vh] gap-[6vh] pl-[15%] pr-[15%]'>
            <div className='flex row items-center gap-[1vw]'>
              <div className="w-[1vw] h-[2px] bg-[#991b1b]"></div>
              <p className='text-[#a8a29e] text-[2vh]'>STUDENTS</p>
            </div>
            <div className='flex flex-row flex-wrap justify-start gap-[2vw]'>
              {élevesCadres}
            </div>
          </div>
          <div className='w-full flex flex-col bg-[#f9f6f1] pb-[7vh] pt-[7vh] gap-[6vh] pl-[15%] pr-[15%] mt-[7vh]'>
            <div className='flex row items-center gap-[1vw]'>
              <div className="w-[1vw] h-[2px] bg-[#991b1b]"></div>
              <p className='text-[#a8a29e] text-[2vh]'>COLLABORATOR</p>
            </div>
            <div className='flex flex-row flex-wrap justify-start gap-[2vw]'>
              {collaborateurCadres}
            </div>
          </div>
          <div className='w-full flex flex-col pt-[7vh] gap-[6vh] pl-[15%] pr-[15%]'>
            <div className='flex row items-center gap-[1vw] '>
              <div className="w-[1vw] h-[2px] bg-[#991b1b]"></div>
              <p className='text-[#a8a29e] text-[2vh] '>CUSTOMER</p>
            </div>
            <div className='flex flex-row flex-wrap justify-start gap-[2vw]'>
              {customerCadres}
            </div>
          </div>
        </section>
        <footer className='flex flex-col items-center bg-[#991b1b] py-12 md:py-[6vh] mt-[5vh] gap-6 md:gap-[3vh] px-6 text-center w-full'>

          <h1 className='text-white text-[4vh] md:text-[5vh] font-bold'>
            Join them
          </h1>

          <p className='text-white/90 text-[1.8vh] md:text-[2vh] w-[90%] md:w-[45%] leading-relaxed'>
            Whether you want to learn, collaborate, or get something built —
            <span className="font-bold"> Tokimahery</span> is ready to help you move forward.
          </p>

          <div className='flex flex-col md:flex-row gap-4 md:gap-[1.5vw] w-full md:w-auto items-center mt-2'>
            <button className='border-2 border-white w-[85%] md:w-fit rounded-full bg-transparent px-8 py-3 md:px-[2vw] md:py-[1vh] text-white font-bold hover:bg-white hover:text-[#991b1b] transition-all active:scale-95'>
              BOOK A COURSE
            </button>
            <button onClick={() => setCount("Collab")} className='border-2 border-white w-[85%] md:w-fit rounded-full bg-transparent px-8 py-3 md:px-[2vw] md:py-[1vh] text-white font-bold hover:bg-white hover:text-[#991b1b] transition-all active:scale-95'>
              COLLABORATE
            </button>
          </div>

        </footer>
      </>

    )
  }
  if (page === "course") {
    return (
      <>
        <nav className="sticky flex row w-full justify-between items-center bg-[#991b1b] ">
          <div className='flex flex-row items-center'>
            <img src="logo.png" alt="" className="md:h-[10vh] w-auto p7:h-[5vh] " />
            <i className="fa-solid fa-bars text-white text-[5vh] p7:text-[3vh] md:hidden cursor-pointer"
              onClick={() => setParametre(Parametre === "" ? "affiche" : "")}>
            </i>
            {Parametre !== "" && (
              <>
                <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setParametre("")}></div>

                <div className='fixed top-0 left-0 h-full w-[80%] bg-[#991b1b] z-50 flex flex-col p-8 shadow-2xl animate-slide-in overflow-y-auto custom-scrollbar'>

                  <li className="list-none self-end text-white text-2xl mb-4 cursor-pointer" onClick={() => setParametre("")}>✕</li>

                  <ul className='flex flex-col items-start gap-6 list-none text-white p-0'>
                    <li onClick={() => { setCount(""); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Home</li>
                    <li onClick={() => { setCount("blog"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Blog</li>
                    <li onClick={() => { setCount("course"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Course</li>
                    <li onClick={() => { setCount("testimonials"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Testimonials</li>
                    <li onClick={() => { setCount("research"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Research</li>
                    <li onClick={() => { setCount("Collab"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Collaboration</li>
                  </ul>

                  <hr className="my-8 border-white/20" />

                  <div className="w-full">
                    {FiltresContenuP7}
                  </div>

                </div>
              </>
            )}
          </div>
          <ul className='hidden md:flex flex-row w-[35%] items-center justify-between list-none text-[white] p7:hidden'>
            <li onClick={() => setCount("")} className='cursor-pointer'>Home</li>
            <li onClick={() => setCount("blog")} className='cursor-pointer'>Blog</li>
            <li onClick={() => setCount("course")} className='cursor-pointer'>Course</li>
            <li onClick={() => setCount("testimonials")} className='cursor-pointer'>Testimonials</li>
            <li onClick={() => setCount("research")} className='cursor-pointer'>Research</li>
             <li onClick={() => setCount("Collab")} className='cursor-pointer'>Collaboration</li>
          </ul>
          <div className='flex row w-[20%] justify-start '>
            <input className="bg-[#991b1b] border-none p7:hidden" type="text" placeholder='Search anything...' />
            <div className='relative inline-block'>
              <i className="fa-solid fa-basket-shopping text-[white] md:text-[5vh] text-[5vh] p7:text-[3vh]" onClick={() => { btnPanier === "" ? setbtnPanier("affiche") : setbtnPanier("") }}></i>
              {nbrAchat > 0 && (
                <p className='absolute top-[-0.5vh] right-[-1vw] bg-[white] text-[#991b1b] text-[1.5vh] font-bold px-1.5 rounded-full min-w-[2.5vh] h-[2.5vh] flex items-center justify-center '>
                  {nbrAchat}
                </p>
              )}
            </div>

            {btnPanier != "" && (
              <div className='flex flex-col p-[2vh] absolute  
              gap-[2vh] md:top-[11vh] right-[2vw] bg-[white] 
              rounded-[15px] shadow-[0_0_5px_grey] md:w-[25%] 
              p7:w-[50%] p7:top-[7vh] p7:'>



                <div className='flex flex-row justify-between items-center border-b pb-2'>
                  <p className=''>Your cart</p>
                  {nbrAchat > 0 && (
                    <button
                      className='text-gray-400 hover:text-red-600 font-bold border-none bg-transparent'
                      onClick={() => { viderPanier(panier); setbtnPanier(""); }}
                    >
                      ✕
                    </button>
                  )}
                </div>


                {nbrAchat === 0 && (
                  <div className='flex flex-col items-center justify-center py-6 text-gray-400'>

                    <h4 className='text-sm'>Your cart is empty</h4>
                  </div>
                )}


                <div className='flex flex-col gap-3'>
                  {nbrAchat > 0 && panier.map((s: any) => (
                    <div key={s.id} className='flex flex-row justify-between items-center bg-gray-50 p-2 rounded-lg'>
                      <p className='text-[1.8vh] text-gray-700 font-medium'>{s.nom}</p>
                      <div className='flex flex-row items-center gap-3'>
                        <p className='font-bold text-sm text-[#991b1b]'>{s.prix} AR</p>
                        <i
                          className="fa-solid fa-trash text-gray-400 hover:text-red-700 cursor-pointer"
                          onClick={() => Exclusion(s)}
                        ></i>
                      </div>
                    </div>
                  ))}
                </div>

                {nbrAchat > 0 && (
                  <div className='flex flex-col pt-4 mt-2'>
                    <div className='flex flex-row justify-between items-center pb-4'>
                      <p className=' text-[2vh]  font-bold text-[#a8a29e]'>TOTAL</p>
                      <p className='text-lg font-bold text-[#991b1b]'>{totalPrix} AR</p>
                    </div>
                    <button className='text-white py-3 bg-[#991b1b] w-full border-none rounded-xl font-bold hover:bg-red-800 transition-colors shadow-md'>
                      CONFIRM ORDER
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
        <main className='flex flex-col items-center w-full py-10 md:py-[5vh] gap-6 md:gap-[3vh] bg-[#f9f6f1] px-4'>

          <div className='flex flex-row items-center gap-3'>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
            <p className='text-[#a8a29e] text-[1.8vh] md:text-[2vh] uppercase tracking-widest'>LEARNING</p>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
          </div>

          <h1 className='text-[4.5vh] md:text-[7vh] font-bold text-center'>
            All<span className='text-[#991b1b]'> courses</span>
          </h1>

          <p className='text-[#a8a29e] text-[1.8vh] md:text-[2vh] w-[90%] md:w-[35%] text-center leading-relaxed'>
            Online and Offline courses development, translation, and research.
            Find the one that fits your level and goals.
          </p>

        </main>
        <section className='md:flex row justify-evenly  rounded-[15px] p-[2vw] mr-[5%] ml-[5%] bg-[#f9f6f1] mt-[2vh] p7:hidden'>
          <div className='flex flex-col items-center '>
            <p className='text-[2vh] text-[#a8a29e] pb-[1vh]'>LANGUAGE</p>
            <div className='flex  row rounded-[15px]'>
              <img className='rounded-l-[15px] opacity-50 hover:opacity-100' src="MLG.png" alt="" onClick={() => setlangueHumain("mg")} />
              <img className=' opacity-50 hover:opacity-100' src="FR.png" alt="" onClick={() => setlangueHumain("fr")} />
              <img className='rounded-r-[15px] opacity-50 hover:opacity-100' src="USA.png" alt="" onClick={() => setlangueHumain("en")} />
            </div>
          </div>
          <div className='flex flex-col items-center '>
            <p className='text-[2vh] text-[#a8a29e] pb-[1vh]'>TECHNOLOGIE</p>
            <select
              name="Techno"
              value={languageProgrammation}
              onChange={(e) => setlanguageProgrammation(e.target.value)}
              className="rounded-full border p-[1vh]"
            >
              <option value="alltech">All technologies</option>
              <option value="javascript">Javascript</option>
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="php">PHP</option>
            </select>
          </div>
          <div className='flex flex-col items-center '>
            <p className='text-[2vh] text-[#a8a29e] pb-[1vh]'>LEVELS</p>
            <select name="level up" id=""
              value={level}
              onChange={(e) => setlevel(e.target.value)}
              className="rounded-full border p-[1vh]"
            >
              <option value="all">All levels</option>
              <option value="beginner">beginner</option>
              <option value="intermediate">intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div>


            <div className='flex flex-col items-center w-full md:w-64'>
              <p className='text-[1.8vh] text-gray-500'>PRICE RANGE:
                <span className='text-[#991b1b] font-bold'> {price} - {price2} AR</span>
              </p>
              <input type="range" min="0" max="300000" step="1000" value={price} onChange={(e) => setPrice(parseInt(e.target.value))} className="w-full accent-[#991b1b]" />
              <input type="range" min="0" max="300000" step="1000" value={price2} onChange={(e) => setPrice2(parseInt(e.target.value))} className="w-full accent-[#991b1b]" />
            </div>
          </div>
          <div>
            <p className='text-[2vh] text-[#a8a29e] pb-[1vh]'>Search</p>
            <input type="email" placeholder='Keywords...' onChange={(e) => setreading(e.target.value)} className='p-[1vh] rounded-[15px] border-none' />
          </div>
          <button className='text-[2vh] text-[#a8a29e] border-none bg-[ #78716c] cursor-pointer' onClick={() => { setPrice(0), setPrice2(300000), setlanguageProgrammation("all"), setlangueHumain("all"), setlevel("all"), setreading("") }}>CLEAR ALL</button>
        </section>
        <section className='flex flex-col mr-[5%] ml-[5%] mt-[5vh]'>
          <p className='pt-[5vh] pb-[5vh] w-full border-[#f9f6f1] border-t-[2px] md:text-[2vh] text-[#a8a29e] ' >{choixfiltre.length} COURSES FOUND</p>
          <div className='flex row flex-wrap justify-start md:gap-[2.3vw] '>
            {cours}
            {choixfiltre.length === 0 && (
              <div className='flex flex-col items-center w-full md:p-[10%]'>
                <h2>No Courses match your filter</h2>
                <a href="#" className="pb-[1vh] pt-[1vh] text-[#991b1b] text-xs font-bold underline tracking-widest " onClick={() => { setPrice(0), setPrice2(300000), setlanguageProgrammation("all"), setlangueHumain("all"), setlevel("all"), setreading("") }}>
                  CLEAR FILTER →
                </a>
              </div>
            )}
          </div>
        </section>
        <footer className='flex flex-col items-center bg-[#991b1b] py-12 md:py-[6vh] mt-auto gap-6 md:gap-[2vh] px-6 text-center w-full'>

          <h1 className='text-white text-[3vh] md:text-[5vh] font-bold leading-tight'>
            Not sure where to start?
          </h1>

          <p className='text-white/90 text-[1.8vh] md:text-[2vh] max-w-[90%] md:max-w-xl leading-relaxed'>
            Book a free discovery call and find the course that fits your goals and schedule
          </p>

          <div className='flex flex-col items-center w-full'>
            <button onClick={() => setCount("Collab")} className='border-2 border-white w-[85%] md:w-fit rounded-full bg-transparent px-8 py-3 md:px-[2vw] md:py-[1vh] text-white font-bold hover:bg-white hover:text-[#991b1b] transition-all active:scale-95'>
              Get in touch
            </button>
          </div>

        </footer>
      </>

    )
  }


  if (page === "blog") {
    return (
      <>
        <nav className="sticky flex row w-full justify-between items-center bg-[#991b1b] ">
          <div className='flex flex-row items-center'>
            <img src="logo.png" alt="" className="md:h-[10vh] w-auto p7:h-[5vh] " />
            <i className="fa-solid fa-bars text-white text-[5vh] p7:text-[3vh] md:hidden cursor-pointer"
              onClick={() => setParametre(Parametre === "" ? "affiche" : "")}>
            </i>
            {Parametre !== "" && (
              <>
                <div className="fixed inset-0 bg-black/50  md:hidden" onClick={() => setParametre("")}></div>
                <ul className='fixed top-0 left-0 h-full w-[70%] bg-[#991b1b] z-50 flex flex-col items-start p-10 gap-8 list-none text-white shadow-2xl animate-slide-in'>
                  <li className="self-end text-2xl mb-4" onClick={() => setParametre("")}>✕</li>
                  <li onClick={() => { setCount(""); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Home</li>
                  <li onClick={() => { setCount("blog"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Blog</li>
                  <li onClick={() => { setCount("course"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Course</li>
                  <li onClick={() => { setCount("testimonials"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Testimonials</li>
                  <li onClick={() => { setCount("Collab"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Collaboration</li>
                </ul>
              </>
            )}
          </div>
          <ul className='hidden md:flex flex-row w-[35%] items-center justify-between list-none text-[white] p7:hidden'>
            <li onClick={() => setCount("")} className='cursor-pointer'>Home</li>
            <li onClick={() => setCount("blog")} className='cursor-pointer'>Blog</li>
            <li onClick={() => setCount("course")} className='cursor-pointer'>Course</li>
            <li onClick={() => setCount("testimonials")} className='cursor-pointer'>Testimonials</li>
            <li onClick={() => setCount("research")} className='cursor-pointer'>Research</li>
             <li onClick={() => setCount("Collab")} className='cursor-pointer'>Collaboration</li>
          </ul>
          <div className='flex row w-[20%] justify-start '>
            <input className="bg-[#991b1b] border-none p7:hidden" type="text" placeholder='Search anything...' />
            <div className='relative inline-block'>
              <i className="fa-solid fa-basket-shopping text-[white] md:text-[5vh] p7:text-[3vh] " onClick={() => { btnPanier === "" ? setbtnPanier("affiche") : setbtnPanier("") }}></i>
              {nbrAchat > 0 && (
                <p className='absolute top-[-0.5vh] right-[-1vw] bg-[white] text-[#030303] text-[1.5vh] font-bold px-1.5 rounded-full min-w-[2.5vh] h-[2.5vh] flex items-center justify-center '>
                  {nbrAchat}
                </p>
              )}
            </div>

            {btnPanier != "" && (
              <div className='flex flex-col p-[2vh] absolute  
              gap-[2vh] md:top-[11vh] right-[2vw] bg-[white] 
              rounded-[15px] shadow-[0_0_5px_grey] md:w-[25%] 
              p7:w-[50%] p7:top-[7vh] p7:'>



                <div className='flex flex-row justify-between items-center border-b pb-2'>
                  <p className=''>Your cart</p>
                  {nbrAchat > 0 && (
                    <button
                      className='text-gray-400 hover:text-red-600 font-bold border-none bg-transparent'
                      onClick={() => { viderPanier(panier); setbtnPanier(""); }}
                    >
                      ✕
                    </button>
                  )}
                </div>


                {nbrAchat === 0 && (
                  <div className='flex flex-col items-center justify-center py-6 text-gray-400'>

                    <h4 className='text-sm'>Your cart is empty</h4>
                  </div>
                )}


                <div className='flex flex-col gap-3'>
                  {nbrAchat > 0 && panier.map((s: any) => (
                    <div key={s.id} className='flex flex-row justify-between items-center bg-gray-50 p-2 rounded-lg'>
                      <p className='text-[1.8vh] text-gray-700 font-medium'>{s.nom}</p>
                      <div className='flex flex-row items-center gap-3'>
                        <p className='font-bold text-sm text-[#991b1b]'>{s.prix} AR</p>
                        <i
                          className="fa-solid fa-trash text-gray-400 hover:text-red-700 cursor-pointer"
                          onClick={() => Exclusion(s)}
                        ></i>
                      </div>
                    </div>
                  ))}
                </div>

                {nbrAchat > 0 && (
                  <div className='flex flex-col pt-4 mt-2'>
                    <div className='flex flex-row justify-between items-center pb-4'>
                      <p className=' text-[2vh]  font-bold text-[#a8a29e]'>TOTAL</p>
                      <p className='text-lg font-bold text-[#991b1b]'>{totalPrix} AR</p>
                    </div>
                    <button className='text-white py-3 bg-[#991b1b] w-full border-none rounded-xl font-bold hover:bg-red-800 transition-colors shadow-md'>
                      CONFIRM ORDER
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
        <main className='flex flex-col items-center w-full py-10 md:py-[5vh] gap-6 md:gap-[3vh] bg-[#f9f6f1] px-4'>
          <div className='flex flex-row items-center gap-3'>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
            <p className='text-[#a8a29e] text-[1.8vh] md:text-[2vh] uppercase tracking-widest'>writing</p>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
          </div>
          <h1 className='text-[5vh] md:text-[7vh] font-bold'>
            The<span className='text-[#991b1b]'> Blog</span>
          </h1>
          <p className='text-[#a8a29e] text-[1.8vh] md:text-[2vh] w-[90%] md:w-[35%] text-center leading-relaxed'>
            Thoughts on teaching, software engineering, language and everything in between
          </p>
        </main>
        <section className='flex flex-col md:flex-row w-full p-4 md:p-[2vw] gap-8 md:gap-[2vh]'>

          <div className='w-full md:w-[75%] flex flex-col gap-6 md:gap-[2vh] items-center'>
            {postes}
            {pagination()}
          </div>
          <div className='w-full md:w-[25%] flex flex-col gap-6 md:gap-[2vh] px-2 md:px-0'>
            <div className='w-full flex flex-col bg-[#f9f6f1] rounded-[15px] p-6 md:p-[1.5vw] gap-3'>
              <div className='flex flex-row items-center gap-3'>
                <div className="w-6 md:w-[1vw] h-[2px] bg-[#991b1b]"></div>
                <p className='text-gray-500 text-xs md:text-[2vh] font-bold tracking-widest'>ARCHIVES</p>
              </div>
              <div className="flex flex-col gap-2">
                {data.archives.map((date, index) => (
                  <div key={index} className='flex flex-row justify-between text-[1.8vh] border-b border-white/50 pb-1'>
                    <p>{date.label}</p>
                    <p className="font-bold text-[#991b1b]">{date.count}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className='w-full flex flex-col bg-[#f9f6f1] rounded-[15px] p-6 md:p-[1.5vw] gap-4'>
              <div className='flex flex-row items-center gap-3'>
                <div className="w-6 md:w-[1vw] h-[2px] bg-[#991b1b]"></div>
                <p className='text-gray-500 text-xs md:text-[2vh] font-bold tracking-widest'>NEWSLETTER</p>
              </div>
              <p className='text-gray-500 text-[1.6vh] leading-snug'>Get new articles straight to your inbox. No spam ever.</p>

              {subscribe === "" ? (
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    placeholder='your @email.com'
                    className='border-none p-3 rounded-xl bg-white text-sm shadow-sm'
                    value={emailTape}
                    onChange={(e) => setEmailTape(e.target.value)}
                  />
                  <button
                    className='border-none bg-[#991b1b] p-3 rounded-xl text-white font-bold hover:bg-white hover:text-[#991b1b] transition-all border-2 border-transparent hover:border-[#991b1b]'
                    onClick={mailNecessaire}
                  >
                    SUBSCRIBE
                  </button>
                </div>
              ) : (
                <p className='text-[#991b1b] font-bold text-center animate-pulse'>You're in! Talk soon.</p>
              )}
            </div>
            <div className='w-full flex flex-col bg-[#f9f6f1] rounded-[15px] p-6 md:p-[1.5vw] gap-4'>
              <div className='flex flex-row items-center gap-3'>
                <div className="w-6 md:w-[1vw] h-[2px] bg-[#991b1b]"></div>
                <p className='text-gray-500 text-xs md:text-[2vh] font-bold tracking-widest'>ON YOUTUBE</p>
              </div>
              <p className="text-sm">Latest video from the channel</p>
              {data.youtubeVideos.map((vid, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="rounded-xl overflow-hidden shadow-md">
                    <iframe
                      width="100%"
                      height="200"
                      src={`https://www.youtube.com/embed/${vid.id}`}
                      title={vid.title}
                      allowFullScreen
                      className="border-none"
                    ></iframe>
                  </div>
                  <p className="text-xs font-medium text-gray-700">{vid.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <footer className='flex flex-col items-center bg-[#991b1b] py-10 md:py-[5vh] mt-[5vh] gap-6 md:gap-[2vh] px-6 text-center'>
          <h1 className='text-white text-[3.5vh] md:text-[5vh] font-bold'>
            Want to go deeper?
          </h1>
          <p className='text-white text-[1.8vh] md:text-[2vh] max-w-md leading-relaxed'>
            Explore the course or get in touch for a consultation
          </p>
          <div className='flex flex-col md:flex-row gap-4 md:gap-[1vw] w-full md:w-auto items-center'>
            <button className='border-2 border-white w-[80%] md:w-fit rounded-[20px] bg-transparent px-6 py-2 md:p-[1vw] text-white font-bold hover:bg-white hover:text-[#991b1b] transition-all'>
              Browse course
            </button>
            <button onClick={() => setCount("Collab")} className='border-2 border-white w-[80%] md:w-fit rounded-[20px] bg-transparent px-6 py-2 md:p-[1vw] text-white font-bold hover:bg-white hover:text-[#991b1b] transition-all'>
              Collaborate
            </button>
          </div>
        </footer>
      </>
    )
  }

  if (page === "") {
    return (
      <>
        <nav className="sticky flex row w-full justify-between items-center bg-[#991b1b] ">
          <div className='flex flex-row items-center'>
            <img src="logo.png" alt="" className="md:h-[10vh] w-auto p7:h-[5vh] " />
            <i className="fa-solid fa-bars text-white text-[5vh] p7:text-[3vh] md:hidden cursor-pointer"
              onClick={() => setParametre(Parametre === "" ? "affiche" : "")}>
            </i>
            {Parametre !== "" && (
              <>
                <div className="fixed inset-0 bg-black/50  md:hidden" onClick={() => setParametre("")}></div>
                <ul className='fixed top-0 left-0 h-full w-[70%] bg-[#991b1b] z-50 flex flex-col items-start p-10 gap-8 list-none text-white shadow-2xl animate-slide-in'>
                  <li className="self-end text-2xl mb-4" onClick={() => setParametre("")}>✕</li>
                  <li onClick={() => { setCount(""); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Home</li>
                  <li onClick={() => { setCount("blog"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Blog</li>
                  <li onClick={() => { setCount("course"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Course</li>
                  <li onClick={() => { setCount("testimonials"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Testimonials</li>
                  <li onClick={() => { setCount("research"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Research</li>
                  <li onClick={() => { setCount("Collab"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Collaboration</li>
                </ul>
              </>
            )}
          </div>
          <ul className='hidden md:flex flex-row w-[35%] items-center justify-between list-none text-[white] p7:hidden'>
            <li onClick={() => setCount("")} className='cursor-pointer'>Home</li>
            <li onClick={() => setCount("blog")} className='cursor-pointer'>Blog</li>
            <li onClick={() => setCount("course")} className='cursor-pointer'>Course</li>
            <li onClick={() => setCount("testimonials")} className='cursor-pointer'>Testimonials</li>
            <li onClick={() => setCount("research")} className='cursor-pointer'>Research</li>
            <li onClick={() => setCount("Collab")} className='cursor-pointer'>Collaboration</li>
          </ul>
          <div className='flex row w-[20%] justify-start '>
            <input className="bg-[#991b1b] border-none p7:hidden" type="text" placeholder='Search anything...' />
            <div className='relative inline-block'>
              <i className="fa-solid fa-basket-shopping text-[white] md:text-[5vh] text-[5vh] p7:text-[3vh]" onClick={() => { btnPanier === "" ? setbtnPanier("affiche") : setbtnPanier("") }}></i>
              {nbrAchat > 0 && (
                <p className='absolute top-[-0.5vh] right-[-1vw] bg-[white] text-[#991b1b] text-[1.5vh] font-bold px-1.5 rounded-full min-w-[2.5vh] h-[2.5vh] flex items-center justify-center '>
                  {nbrAchat}
                </p>
              )}
            </div>

            {btnPanier != "" && (
              <div className='flex flex-col p-[2vh] absolute  
              gap-[2vh] md:top-[11vh] right-[2vw] bg-[white] 
              rounded-[15px] shadow-[0_0_5px_grey] md:w-[25%] 
              p7:w-[50%] p7:top-[7vh] p7:'>



                <div className='flex flex-row justify-between items-center border-b pb-2'>
                  <p className=''>Your cart</p>
                  {nbrAchat > 0 && (
                    <button
                      className='text-gray-400 hover:text-red-600 font-bold border-none bg-transparent'
                      onClick={() => { viderPanier(panier); setbtnPanier(""); }}
                    >
                      ✕
                    </button>
                  )}
                </div>


                {nbrAchat === 0 && (
                  <div className='flex flex-col items-center justify-center py-6 text-gray-400'>

                    <h4 className='text-sm'>Your cart is empty</h4>
                  </div>
                )}


                <div className='flex flex-col gap-3'>
                  {nbrAchat > 0 && panier.map((s: any) => (
                    <div key={s.id} className='flex flex-row justify-between items-center bg-gray-50 p-2 rounded-lg'>
                      <p className='text-[1.8vh] text-gray-700 font-medium'>{s.nom}</p>
                      <div className='flex flex-row items-center gap-3'>
                        <p className='font-bold text-sm text-[#991b1b]'>{s.prix} AR</p>
                        <i
                          className="fa-solid fa-trash text-gray-400 hover:text-red-700 cursor-pointer"
                          onClick={() => Exclusion(s)}
                        ></i>
                      </div>
                    </div>
                  ))}
                </div>

                {nbrAchat > 0 && (
                  <div className='flex flex-col pt-4 mt-2'>
                    <div className='flex flex-row justify-between items-center pb-4'>
                      <p className=' text-[2vh]  font-bold text-[#a8a29e]'>TOTAL</p>
                      <p className='text-lg font-bold text-[#991b1b]'>{totalPrix} AR</p>
                    </div>
                    <button className='text-white py-3 bg-[#991b1b] w-full border-none rounded-xl font-bold hover:bg-red-800 transition-colors shadow-md'>
                      CONFIRM ORDER
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
        <main className='w-full flex md:flex-row items-center pt-[10%] pb-[5%] bg-[#f9f6f1] p7:flex-col '>
          <div className="flex flex-col w-full md:w-1/2 gap-4 md:gap-[1vh] items-center md:items-start justify-center px-6 md:px-0 md:ml-[20vw] text-center md:text-left overflow-x-hidden">
            <div className='flex flex-row items-center gap-2'>
              <div className="hidden md:block w-[2vw] h-[1px] bg-[#991b1b]"></div>
              <p className="text-[#991b1b] uppercase tracking-widest text-[1.2vh] md:text-[1.5vh] font-bold">
                portfolio & services
              </p>
            </div>
            <h1 className="text-[3.5vh] md:text-[7vh] font-serif italic leading-tight break-words w-full">
              Tokimahery
            </h1>
            <h1 className="text-[3.5vh] md:text-[7vh] font-serif italic text-[#991b1b] leading-tight break-words w-full">
              Ramarozaka
            </h1>
            <ul className="flex flex-wrap justify-center md:justify-start gap-x-2 gap-y-1 py-2 tracking-tighter md:tracking-widest uppercase text-[#a8a29e] text-[1.1vh] md:text-[1.5vh] w-full list-none">
              <li>.CONSULTANT</li>
              <li>.TEACHER</li>
              <li>.DEVELOPER</li>
              <li>.TRANSLATOR</li>
              <li>.PHD</li>
            </ul>
            <p className="py-2 text-gray-600 leading-relaxed w-full md:w-[70%] text-[1.6vh] md:text-[2vh]">
              Bridging knowledge across discipline - from cutting-edge software
              development to academic research and multilingual expertise
            </p>
            <div className="flex flex-row flex-wrap justify-center md:justify-start items-center py-4 w-full gap-3">
              <button onClick={() => setCount("course")} className="shadow-md border-none px-4 py-2 md:p-[1vw] bg-[#991b1b] text-white rounded-xl text-xs md:text-sm whitespace-nowrap">
                Book a course
              </button>
              <button className="shadow-md border border-[#e5e0d8] px-4 py-2 md:p-[1vw] rounded-xl font-medium text-xs md:text-sm bg-white whitespace-nowrap">
                About me
              </button>
            </div>
            <a href="#" className=" text-[#b91c1c;] text-[1.2vh] font-bold underline tracking-widest">
              ASK FOR A COLLABORATION →
            </a>
            <ul className='flex flex-row list-none gap-6 mt-4'>
              <li><i className="fa-brands fa-facebook hover:text-[#b91c1c;] text-[2.5vh] md:text-[4vh]"></i></li>
              <li><i className="fa-brands fa-youtube hover:text-[#b91c1c;] text-[2.5vh] md:text-[4vh]"></i></li>
              <li><i className="fa-brands fa-instagram hover:text-[#b91c1c;] text-[2.5vh] md:text-[4vh]"></i></li>
              <li><i className="fa-brands fa-linkedin hover:text-[#b91c1c;] text-[2.5vh] md:text-[4vh]"></i></li>
            </ul>
          </div>
          <div className=" flex-col w-1/2 md:flex h-auto p7:hidden">
            <div className='absolute w-[19vw] h-[19vw] rounded-[50%] right-[6vw] top-[9vw] border-[1px] border-[#e5e7eb]'>
              <div className='absolute w-[15vw] h-[15vw] border-[1px] border-[#e5e7eb] rounded-[50%] left-[1vw] bottom-[1VW]'>

              </div>
            </div>
            <div className='border-[2px] border-[#FFC0CB] rounded-full h-[42vh] w-[42vh] '>

              <img src="saphoto.png" alt="" className=' shadow-[0_10px_30px_rgba(139,0,0,0.2)] rounded-full h-[40vh] pl-[2vh] pt-[2vh]' />

            </div>
          </div>

        </main>
        <section className='w-full flex flex-col md:flex-row px-[5%] md:px-[20%] justify-center py-[10%] items-center md:items-start'>

          <div className='flex w-full md:w-1/2 flex-col items-center md:items-start pb-[2vh] md:pb-0'>
            <div className='flex flex-row items-center gap-4'>
              <div className="w-8 md:w-[2vw] h-[0.5vh] bg-[#991b1b]"></div>
              <p className="uppercase tracking-widest text-xs font-bold text-[#991b1b]">who i am</p>

              <div className="md:hidden w-8 h-[0.5vh] bg-[#991b1b]"></div>
            </div>
            <div className='flex flex-col md:flex-row items-center gap-6 mt-4 w-full'>

              <h1 className='text-[5vh] md:text-[7vh] font-serif italic md:w-auto leading-tight'>
                About me
              </h1>
              <div className='relative flex items-center md:hidden justify-center border-[2px] border-[#FFC0CB] rounded-full h-[22vh] w-[22vh] shrink-0'>
                <img
                  src="saphoto.png"
                  alt="Profil"
                  className='shadow-[0_10px_30px_rgba(139,0,0,0.2)] rounded-full h-[20vh] w-[20vh] object-cover'
                />
              </div>

            </div>
          </div>
          <div className='flex flex-col w-full md:w-1/2 gap-4 md:gap-[2vh] items-center md:items-start text-center md:text-left px-4 md:px-0'>
            <p className='text-[#a8a29e] text-[1.8vh] md:text-[2vh] leading-relaxed'>{data.aboutMe_part1}</p>
            <p className='text-[#a8a29e] text-[1.8vh] md:text-[2vh] border-b-2 border-[#FFC0CB] pb-[2vh] leading-relaxed'>
              {data.aboutMe_part2}
            </p>
            <div className='flex flex-row justify-evenly w-full md:w-full'>
              {valeView}
            </div>
          </div>
        </section>
        <section className='flex flex-col items-center gap-6 md:gap-[5vh] bg-[#f9f6f1] py-10 md:py-[5vh] px-4'>
          <div className='flex flex-row items-center gap-3'>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
            <p className="uppercase tracking-widest text-xs font-bold text-[#a8a29e]">Learning</p>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
          </div>
          <div className='flex flex-col items-center w-full'>
            <h1 className='w-full md:w-[20%] text-center text-[3.5vh] md:text-[6vh] font-bold leading-tight'>
              Course online and offline
            </h1>
          </div>
          <div className='w-full flex flex-col md:flex-row justify-center items-center gap-6 md:gap-[2vw]'>
            {CoursOnOffline}
          </div>
          <a href="#" className=" text-[#991b1b] text-[1.2vh] font-bold underline tracking-widest" onClick={() => setCount("course")}>
            VIEW ALL COURSES →
          </a>
        </section>
        <section className='flex flex-col gap-6 md:gap-[4vh] pt-[5vh] items-center md:items-start'>
          <div className='flex flex-row items-center gap-3 md:pl-[20%] w-full justify-center md:justify-start'>
            <div className="w-6 md:w-[2vw] h-[2px] bg-[#991b1b]"></div>
            <p className='text-[#a8a29e] text-[1.8vh] md:text-[2vh] uppercase tracking-widest'>BACKGROUND</p>
            <div className="md:hidden w-6 h-[2px] bg-[#991b1b]"></div>
          </div>

          <h1 className='text-[4vh] md:text-[6vh] font-serif italic md:pl-[20%]'>Experience</h1>


          <div className='flex flex-row flex-wrap justify-center ml-[10%]'>
            {exp}
          </div>

        </section>
        <footer className='flex flex-col items-center bg-[#991b1b] py-10 mt-[5vh] gap-4 px-6 text-center'>
          <h1 className='text-white text-[3.5vh] md:text-[5vh] font-bold'>Ready to collaborate?</h1>

          <p className='text-white text-[1.8vh] md:text-[2vh] max-w-lg leading-relaxed'>
            Whether you're looking for a course, a consultation or a translation — let's talk
          </p>

          <button className='mt-2 border-2 border-white w-fit rounded-[20px] bg-transparent px-6 py-2 text-white font-bold hover:bg-white hover:text-[#991b1b] transition-colors'
            onClick={() => setCount("Collab")}>
            Get in touch
          </button>
        </footer>
      </>
    )
  }
  if (page == "Collab") {
    return (
      <>
        <nav className="sticky flex row w-full justify-between items-center bg-[#991b1b] ">
          <div className='flex flex-row items-center'>
            <img src="logo.png" alt="" className="md:h-[10vh] w-auto p7:h-[5vh] " />
            <i className="fa-solid fa-bars text-white text-[5vh] p7:text-[3vh] md:hidden cursor-pointer"
              onClick={() => setParametre(Parametre === "" ? "affiche" : "")}>
            </i>
            {Parametre !== "" && (
              <>
                <div className="fixed inset-0 bg-black/50  md:hidden" onClick={() => setParametre("")}></div>
                <ul className='fixed top-0 left-0 h-full w-[70%] bg-[#991b1b] z-50 flex flex-col items-start p-10 gap-8 list-none text-white shadow-2xl animate-slide-in'>
                  <li className="self-end text-2xl mb-4" onClick={() => setParametre("")}>✕</li>
                  <li onClick={() => { setCount(""); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Home</li>
                  <li onClick={() => { setCount("blog"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Blog</li>
                  <li onClick={() => { setCount("course"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Course</li>
                  <li onClick={() => { setCount("testimonials"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Testimonials</li>
                  <li onClick={() => { setCount("research"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Research</li>
                   <li onClick={() => { setCount("Collab"); setParametre(""); }} className='cursor-pointer text-xl hover:translate-x-2 transition-transform'>Collab</li>
                </ul>
              </>
            )}
          </div>
          <ul className='hidden md:flex flex-row w-[35%] items-center justify-between list-none text-[white] p7:hidden'>
            <li onClick={() => setCount("")} className='cursor-pointer'>Home</li>
            <li onClick={() => setCount("blog")} className='cursor-pointer'>Blog</li>
            <li onClick={() => setCount("course")} className='cursor-pointer'>Course</li>
            <li onClick={() => setCount("testimonials")} className='cursor-pointer'>Testimonials</li>
            <li onClick={() => setCount("research")} className='cursor-pointer'>Research</li>
             <li onClick={() => setCount("Collab")} className='cursor-pointer'>Collab</li>
          </ul>
          <div className='flex row w-[20%] justify-start '>
            <input className="bg-[#991b1b] border-none p7:hidden" type="text" placeholder='Search anything...' />
            <div className='relative inline-block'>
              <i className="fa-solid fa-basket-shopping text-[white] md:text-[5vh] text-[5vh] p7:text-[3vh]" onClick={() => { btnPanier === "" ? setbtnPanier("affiche") : setbtnPanier("") }}></i>
              {nbrAchat > 0 && (
                <p className='absolute top-[-0.5vh] right-[-1vw] bg-[white] text-[#991b1b] text-[1.5vh] font-bold px-1.5 rounded-full min-w-[2.5vh] h-[2.5vh] flex items-center justify-center '>
                  {nbrAchat}
                </p>
              )}
            </div>

            {btnPanier != "" && (
              <div className='flex flex-col p-[2vh] absolute  
                  gap-[2vh] md:top-[11vh] right-[2vw] bg-[white] 
                  rounded-[15px] shadow-[0_0_5px_grey] md:w-[25%] 
                  p7:w-[50%] p7:top-[7vh] p7:'>



                <div className='flex flex-row justify-between items-center border-b pb-2'>
                  <p className=''>Your cart</p>
                  {nbrAchat > 0 && (
                    <button
                      className='text-gray-400 hover:text-red-600 font-bold border-none bg-transparent'
                      onClick={() => { viderPanier(panier); setbtnPanier(""); }}
                    >
                      ✕
                    </button>
                  )}
                </div>


                {nbrAchat === 0 && (
                  <div className='flex flex-col items-center justify-center py-6 text-gray-400'>

                    <h4 className='text-sm'>Your cart is empty</h4>
                  </div>
                )}


                <div className='flex flex-col gap-3'>
                  {nbrAchat > 0 && panier.map((s: any) => (
                    <div key={s.id} className='flex flex-row justify-between items-center bg-gray-50 p-2 rounded-lg'>
                      <p className='text-[1.8vh] text-gray-700 font-medium'>{s.nom}</p>
                      <div className='flex flex-row items-center gap-3'>
                        <p className='font-bold text-sm text-[#991b1b]'>{s.prix} AR</p>
                        <i
                          className="fa-solid fa-trash text-gray-400 hover:text-red-700 cursor-pointer"
                          onClick={() => Exclusion(s)}
                        ></i>
                      </div>
                    </div>
                  ))}
                </div>

                {nbrAchat > 0 && (
                  <div className='flex flex-col pt-4 mt-2'>
                    <div className='flex flex-row justify-between items-center pb-4'>
                      <p className=' text-[2vh]  font-bold text-[#a8a29e]'>TOTAL</p>
                      <p className='text-lg font-bold text-[#991b1b]'>{totalPrix} AR</p>
                    </div>
                    <button className='text-white py-3 bg-[#991b1b] w-full border-none rounded-xl font-bold hover:bg-red-800 transition-colors shadow-md'>
                      CONFIRM ORDER
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

        </nav>
        <div className="bg-[#f9f6f1] min-h-screen pb-10">
          <h1 className="text-center font-serif italic text-[4vh] md:text-[6vh] py-10 text-gray-800">
            Collaborate with  <span className="text-[#991b1b]">T. Ramarozaka</span>
          </h1>

          <main className="flex flex-col lg:flex-row items-start justify-center gap-12 px-6 md:px-[5vw]">


            <div className="w-full lg:w-[60%]">
              <h2 className="font-serif text-[3vh] mb-8 border-b-2 border-[#991b1b] w-fit">Areas of expertise </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


                <div className="bg-white p-6 rounded-[15px] shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                  <i className="fa-solid fa-code text-[#991b1b] text-3xl mb-4 bg-[#f9f6f1] p-[2vh] flex justify-center items-center rounded-xl"></i>
                  <h3 className="font-bold text-[2vh] mb-2">Software development & Architecture</h3>
                  <p className="text-gray-500 text-sm">Expertise in  React, Python, and Robust system design.</p>
                </div>


                <div className="bg-white p-6 rounded-[15px] shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                  <i className="fa-solid fa-magnifying-glass text-[#991b1b] text-3xl mb-4 bg-[#f9f6f1] p-[2vh] flex justify-center items-center rounded-xl"></i>
                  <h3 className="font-bold text-[2vh] mb-2">Academic research & Pedagogy</h3>
                  <p className="text-gray-500 text-sm">Co-authoring publication, curriculum design.</p>
                </div>


                <div className="bg-white p-6 rounded-[15px] shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                  <i className="fa-solid fa-language text-[#991b1b] text-3xl mb-4 bg-[#f9f6f1] p-[2vh] flex justify-center items-center rounded-xl"></i>
                  <h3 className="font-bold text-[2vh] mb-2">Translation & Multingual expertise</h3>
                  <p className="text-gray-500 text-sm">Technical and cultural translation services (EN/FR/MG)..</p>
                </div>

              </div>
            </div>


            <div className="w-full lg:w-[30%]">
              <h2 className="font-serif text-[3vh] mb-8 border-b-2 border-[#991b1b] w-fit">The Proces</h2>
              <div className="relative  ml-4 pl-8 flex flex-col ">
                <div className="relative">
                  <span className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-[#991b1b]"></span>
                  <p className="font-bold pb-[4vh] border-l-2 border-[#991b1b] ml-[-2.5vw] pl-[2vw]">Initial Contact & Briefing</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[#991b1b]"></span>
                  <p className="font-bold  pb-[4vh] border-l-2 border-[#991b1b] ml-[-2.5vw] pl-[2vw]">Needs Assessment</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[#991b1b]"></span>
                  <p className="font-bold  pb-[4vh] border-l-2 border-[#991b1b] ml-[-2.5vw] pl-[2vw]">Proposal & Action Plan</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] top-3 w-4 h-4 rounded-full bg-[#991b1b]"></span>
                  <p className="font-bold   border-l-2 border-[#991b1b] ml-[-2.5vw] pl-[2vw]">Execution & Follow-up</p>
                </div>
              </div>
            </div>
          </main>
          <footer className='flex flex-col items-center bg-[#f9f6f1] pt-10 pb-12 px-6 gap-6 w-full'>





            <ul className='flex flex-row list-none gap-8 text-gray-400'>
              <li><i className="fa-brands fa-facebook hover:text-[#991b1b] text-[3vh] transition-colors cursor-pointer"></i></li>
              <li><i className="fa-brands fa-youtube hover:text-[#991b1b] text-[3vh] transition-colors cursor-pointer"></i></li>
              <li><i className="fa-brands fa-instagram hover:text-[#991b1b] text-[3vh] transition-colors cursor-pointer"></i></li>
              <li><i className="fa-brands fa-linkedin hover:text-[#991b1b] text-[3vh] transition-colors cursor-pointer"></i></li>
            </ul>
            <div className="w-[90%] md:w-[80%] h-[1px] bg-gray-300 mb-2"></div>


            <p className='text-gray-600 text-[1.6vh] md:text-[4vh] text-center max-w-2xl leading-relaxed'>
              Discover my Services & Publications or 
              <span className="font-bold text-gray-800 underline decoration-[#991b1b] ml-1 cursor-pointer">Contact me</span> for a specific project.
            </p>


            <button className='bg-[#400d0d] text-white text-[1.4vh] md:text-[3vh] font-bold py-4 px-10 rounded-full shadow-lg hover:bg-[#991b1b] transition-all active:scale-95 uppercase tracking-wider mt-2'>
             REQUEST A COLLABORATION MEETING
            </button>

          </footer>

        </div>

      </>

    )
  }


};


export default App
