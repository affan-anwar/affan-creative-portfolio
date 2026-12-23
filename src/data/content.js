// All portfolio text and media lists live here. Edit this file to update the site.
export const asset = (p) => `${import.meta.env.BASE_URL}${p}`

export const profile = {
  email: 'mdaffananwar2025@gmail.com',
  phone: '+91 8292864221',
  tel: '+918292864221',
  linkedin: 'https://www.linkedin.com/in/mdaffananwar',
  github: 'https://github.com/affan-anwar',
}

export const nav = [['About', 'about'], ['Skills', 'skills'], ['Design', 'creative'], ['Banners', 'banners'], ['Motion', 'motion'], ['Projects', 'projects'], ['Contact', 'contact']]

export const skills = [
  ['Languages', ['JavaScript (ES6+)', 'Python', 'SQL']],
  ['Frontend', ['HTML5', 'CSS3', 'React.js', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap', 'Vite', 'Responsive Design']],
  ['Backend and integrations', ['Django', 'REST APIs', 'Razorpay', 'Twilio Verify', 'OpenAI API', 'Open-Meteo API', 'Formspree']],
  ['Databases', ['SQL', 'PostgreSQL', 'Database Management', 'Data Modeling']],
  ['Data analytics', ['Microsoft Excel', 'Advanced Excel', 'Pivot Tables', 'Power BI', 'Tableau', 'Dashboard Development', 'Data Cleaning', 'Data Visualization', 'Exploratory Data Analysis (EDA)', 'Statistical Analysis', 'Data Interpretation', 'Data Reporting', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn']],
  ['Data engineering', ['ETL / ELT', 'Data Warehousing', 'Data Pipelines', 'Data Transformation', 'Data Integration', 'Apache Spark', 'PySpark', 'Apache Airflow', 'Hadoop', 'Databricks']],
  ['Cloud and DevOps', ['AWS', 'Azure', 'Linux', 'CI/CD']],
  ['AI and LLMs', ['Large Language Models (LLMs)', 'Retrieval-Augmented Generation (RAG)', 'Vector Databases', 'Prompt Engineering', 'LangChain', 'ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot']],
  ['Tools and testing', ['Git', 'GitHub', 'VS Code', 'Render', 'Vitest']],
  ['Design and advertising', ['Figma', 'Photopea', 'Bonzai Reach Media', 'HTML5 Banners', 'GSAP']],
  ['Methodologies', ['SDLC', 'Agile Model', 'Waterfall Model']],
  ['Strengths', ['Problem Solving', 'Analytical Thinking']],
]

export const creatives = [
  { img: 'creatives/workmate-social.webp', title: 'WorkMate: social post', type: 'Social media creative · 1080×1080' },
  { img: 'creatives/skycast-story.webp', title: 'SkyCast: feed poster', type: 'Social media creative · 1080×1350' },
  { img: 'creatives/tripnest-promo.webp', title: 'TripNest: campaign banner', type: 'Digital banner · 1600×900' },
  { img: 'creatives/dineflow-poster.webp', title: 'DineFlow: promo poster', type: 'Promotional design · 1080×1350' },
]
// Add your own Photopea work: put the image in public/creatives/ and add a line here, e.g.
// { img: 'creatives/my-poster.webp', title: 'My poster', type: 'Made in Photopea' }
export const myDesigns = []
// Add your own edited videos: put the MP4 in public/videos/ and add { src: 'videos/my-edit.mp4', title: '...' }
export const myVideos = []

export const campaigns = [
  { folder: 'intrust', brand: 'Intrust Group', about: 'Three-step story: services, approach, then certifications and an enquiry button.' },
  { folder: 'cosmopolitan', brand: 'Cosmopolitan Shutters', about: 'Black Friday sale set that rotates through product photos while the offer stays in view.' },
]
export const sizes = [[300, 250], [728, 90], [160, 600], [300, 600], [320, 50]]

export const projects = [
  { name: 'TripNest', kind: 'Travel booking platform · Internship project, Middlebox', shots: ['projects/tripnest.webp', 'projects/tripnest-2.webp'],
    about: 'Trip packages, five-star hotel stays and airport or station pickups in one place, with customer, driver and admin roles.',
    features: ['Booking flows for trips, hotels and pickups', 'Live driver tracking on a Leaflet map', 'Mobile OTP login and document verification', 'Light and dark mode'],
    problem: 'Two people could book the last room at the same moment.', solution: 'The row is locked while a booking is saved, and overlapping dates are checked.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS3', 'Python REST API', 'SQL', 'Leaflet'],
    live: 'https://tripnest-affan.netlify.app/', code: 'https://github.com/affan-anwar/Tripnest-travel-booking' },
  { name: 'DineFlow', kind: 'Food ordering and table booking · Personal project', shots: ['projects/dineflow-2.webp', 'projects/dineflow.webp'],
    about: 'Customers discover restaurants, order food and book tables. Admins manage restaurants, menus, orders and bookings.',
    features: ['Guest cart that merges on login', 'Razorpay checkout and cash on delivery', 'Password and OTP sign-in', 'Chat assistant and admin dashboard'],
    problem: 'A payment result sent by the browser cannot be trusted on its own.', solution: 'The server verifies the Razorpay signature before it creates the order.',
    tech: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript', 'SQL'],
    live: 'https://dineflow-vmxc.onrender.com' },
  { name: 'SkyCast', kind: 'Weather application · Personal project', shots: ['projects/skycast.webp'], note: 'Screenshot shows sample weather values.',
    about: 'Search a city and see temperature, feels-like, humidity, wind speed and conditions.',
    features: ['City search', 'Loading and error states', 'Weather codes shown as readable conditions', 'Responsive card'],
    problem: 'Weather needs coordinates, but people type city names.', solution: 'A service module looks up the city first, then requests its forecast.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Open-Meteo API'],
    live: 'https://affan-anwar.github.io/skycast-weather-app/', code: 'https://github.com/affan-anwar/skycast-weather-app' },
  { name: 'WorkMate', kind: 'Task manager · Personal project', shots: ['projects/workmate.webp'],
    about: 'Add, complete and delete tasks, tag them by priority and category, and follow progress.',
    features: ['Priority and category tags', 'Complete and undo', 'Progress bar', 'Clear all tasks'],
    problem: 'The list and the progress bar must never disagree.', solution: 'Progress is calculated straight from the task list, not stored separately.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS3'],
    live: 'https://affan-anwar.github.io/WORKMATE/', code: 'https://github.com/affan-anwar/WORKMATE' },
  { name: 'Grace Marketing', kind: 'Marketing website · Design recreation practice', shots: ['projects/grace.webp'],
    about: 'A landing page for a digital marketing agency, recreated from a reference design.',
    features: ['Hero with call to action', 'Service and team sections', 'Blog previews', 'Custom image-led layout'],
    problem: 'A reference design has many different section layouts on one page.', solution: 'Each section is built as its own block with shared colours and buttons.',
    tech: ['HTML5', 'CSS3'],
    live: asset('work/grace/index.html') },
]

export const journey = [
  ['Front-end development', 'Building interfaces with HTML5, CSS3, JavaScript and React.'],
  ['Practical projects', 'Turning ideas into working apps: WorkMate, SkyCast, DineFlow and TripNest.'],
  ['Photopea exploration', 'Practising layers, composition and image editing.'],
  ['Bonzai Reach Media', 'Learning the advertising flow from creating to analysing.'],
  ['Creative design practice', 'Exploring layout, type, colour and motion.'],
  ['Continuous improvement', 'Learning new tools through real practice.'],
]
