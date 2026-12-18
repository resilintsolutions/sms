export type Fields = Record<string, string>;
export type Block = { fields: Fields; items?: Fields[]; hidden?: boolean };
export type Page = Record<string, Block>;
export type Config = {
  campus?: Page;
  site?: Fields;
  contact?: Fields;
  hero?: Fields;
  about?: Fields;
};
export type Notice = {
  title: string;
  title_bn?: string;
  body?: string;
  body_bn?: string;
  published_at: string;
};
const link = (title: string, bn: string, url: string, icon = '') => ({
  title,
  title_bn: bn,
  url,
  icon,
});
const card = (
  title: string,
  bn: string,
  description: string,
  description_bn: string,
  image: string,
  icon: string,
) => ({
  title,
  title_bn: bn,
  description,
  description_bn,
  image,
  icon,
  url: '',
});
export const defaults: Page = {
  header: {
    fields: {
      name: 'Our School & College',
      name_bn: 'আমাদের স্কুল ও কলেজ',
      logo: '',
      hours: 'School Hours: Sun – Thu, 8:00 AM – 3:00 PM',
      hours_bn: 'স্কুলের সময়: রবি – বৃহস্পতি, সকাল ৮টা – বিকেল ৩টা',
      login: 'Portal Login',
      login_bn: 'পোর্টাল লগইন',
      loginUrl: '/login',
    },
    items: [
      link('Home', 'হোম', '#home'),
      link('About', 'পরিচিতি', '#about'),
      link('Academics', 'শিক্ষা', '#academic'),
      link('Admission', 'ভর্তি', '#admission'),
      link('Notice Board', 'নোটিশ', '#notices'),
      link('Campus Life', 'ক্যাম্পাস', '#campus'),
      link('Contact', 'যোগাযোগ', '#contact'),
    ],
  },
  hero: {
    fields: {
      title: 'Inspiring Minds.',
      title_bn: 'অনুপ্রেরণায় জাগি।',
      accent: 'Building Futures.',
      accent_bn: 'ভবিষ্যৎ গড়ি।',
      description:
        'A leading School and College in Bangladesh, committed to quality education, character building, and holistic development.',
      description_bn:
        'মানসম্মত শিক্ষা, চরিত্র গঠন ও সার্বিক বিকাশে প্রতিশ্রুতিবদ্ধ বাংলাদেশের একটি অগ্রণী স্কুল ও কলেজ।',
      image: '/campus-hero.png',
      button: 'Apply for Admission',
      button_bn: 'ভর্তির আবেদন',
      url: '#admission',
      secondary: 'Explore Our Campus',
      secondary_bn: 'ক্যাম্পাস দেখুন',
      secondaryUrl: '#campus',
    },
  },
  shortcuts: {
    fields: {},
    items: [
      link('Admission', 'ভর্তি', '#admission', 'GraduationCap'),
      link('Academic Calendar', 'শিক্ষাপঞ্জি', '#events', 'CalendarDays'),
      link('Results', 'ফলাফল', '/student/results', 'Chart'),
      link('Fees & Payments', 'ফি ও পেমেন্ট', '/parent/fees', 'Coins'),
      link('Student Portal', 'শিক্ষার্থী পোর্টাল', '/student', 'Laptop'),
      link('Certificate Verification', 'সনদ যাচাই', '#verify', 'ShieldCheck'),
    ],
  },
  about: {
    fields: {
      label: 'About Our School & College',
      label_bn: 'আমাদের প্রতিষ্ঠান',
      title: 'A Nurturing Place for Quality Education',
      title_bn: 'মানসম্মত শিক্ষার অনুকূল পরিবেশ',
      description:
        'Our School & College is a general education institution in Bangladesh, dedicated to providing a supportive, value-based learning environment from primary to higher secondary level. We focus on academic excellence, moral values, discipline and the all-round development of our learners.',
      description_bn:
        'প্রাথমিক থেকে উচ্চ মাধ্যমিক পর্যন্ত শিক্ষার্থীদের জন্য মূল্যবোধভিত্তিক শিক্ষা নিশ্চিত করি আমরা। শিক্ষার পাশাপাশি শৃঙ্খলা, নৈতিকতা ও শিক্ষার্থীদের সার্বিক বিকাশ আমাদের লক্ষ্য।',
      image: 'photo:0',
      mission: 'Our Mission',
      mission_bn: 'আমাদের লক্ষ্য',
      text: 'To provide quality education, nurture responsible citizens, and empower students to contribute positively to society and the country.',
      text_bn:
        'মানসম্মত শিক্ষার মাধ্যমে দায়িত্বশীল নাগরিক তৈরি করা এবং দেশ ও সমাজের উন্নয়নে শিক্ষার্থীদের সক্ষম করে তোলা।',
      button: 'Learn More',
      button_bn: 'আরও জানুন',
      url: '#why',
    },
  },
  principal: {
    fields: {
      title: 'Message from the Principal',
      title_bn: 'অধ্যক্ষের বার্তা',
      image: 'photo:1',
      description:
        'Dear students, parents and well-wishers, welcome to Our School & College. We are committed to providing a safe, caring and inspiring environment where every student can learn, grow and achieve their potential.',
      description_bn:
        'প্রিয় শিক্ষার্থী, অভিভাবক ও শুভানুধ্যায়ী, আমাদের প্রতিষ্ঠানে স্বাগতম। প্রতিটি শিক্ষার্থীর জন্য নিরাপদ ও অনুপ্রেরণামূলক পরিবেশ গড়তে আমরা প্রতিশ্রুতিবদ্ধ।',
      name: 'Md. Rezaul Karim',
      name_bn: 'মো. রেজাউল করিম',
      role: 'Principal',
      role_bn: 'অধ্যক্ষ',
    },
  },
  academic: {
    fields: {
      label: 'Academic Programs',
      label_bn: 'শিক্ষা কার্যক্রম',
      title: 'Our Academic Programs',
      title_bn: 'আমাদের শিক্ষা কার্যক্রম',
      description:
        'A complete and well-structured learning pathway from primary to higher secondary level.',
      description_bn:
        'প্রাথমিক থেকে উচ্চ মাধ্যমিক পর্যন্ত সুপরিকল্পিত পাঠক্রম।',
    },
    items: [
      {
        ...card(
          'Primary',
          'প্রাথমিক',
          'A strong foundation in learning, values and good habits.',
          'শিক্ষা ও মূল্যবোধের মজবুত ভিত্তি।',
          'photo:2',
          'Users',
        ),
        grade: 'Class I – V',
        grade_bn: 'প্রথম – পঞ্চম',
      },
      {
        ...card(
          'Secondary',
          'মাধ্যমিক',
          'A balanced curriculum for academic growth and life skills.',
          'জীবনদক্ষতা ও জ্ঞান অর্জনের জন্য সুষম পাঠক্রম।',
          'photo:3',
          'BookOpen',
        ),
        grade: 'Class VI – X',
        grade_bn: 'ষষ্ঠ – দশম',
      },
      {
        ...card(
          'Higher Secondary',
          'উচ্চ মাধ্যমিক',
          'Preparing students for higher studies and future opportunities.',
          'উচ্চশিক্ষা ও ভবিষ্যতের জন্য প্রস্তুতি।',
          'photo:4',
          'CalendarDays',
        ),
        grade: 'Class XI – XII',
        grade_bn: 'একাদশ – দ্বাদশ',
      },
    ],
  },
  notices: {
    fields: {
      label: 'Notice',
      label_bn: 'নোটিশ',
      title: 'Latest Notices',
      title_bn: 'সর্বশেষ নোটিশ',
      button: 'View All',
      button_bn: 'সব দেখুন',
    },
    items: [
      {
        title: 'Admission for Class VI (2027 session) is now open.',
        title_bn: 'ষষ্ঠ শ্রেণিতে ভর্তি চলছে।',
        description:
          'Contact the school office with your most recent academic record.',
        description_bn: 'সর্বশেষ ফলাফলসহ স্কুল অফিসে যোগাযোগ করুন।',
        date: '2026-12-15',
        url: '#admission',
      },
      {
        title: 'Annual examination routine published',
        title_bn: 'বার্ষিক পরীক্ষার সময়সূচি প্রকাশিত',
        description:
          'Collect your examination schedule from the class teacher.',
        description_bn:
          'শ্রেণি শিক্ষকের কাছ থেকে পরীক্ষার সময়সূচি সংগ্রহ করুন।',
        date: '2026-11-15',
        url: '',
      },
      {
        title: 'Class XI admission information',
        title_bn: 'একাদশ শ্রেণিতে ভর্তি তথ্য',
        description: 'Please contact the admissions office.',
        description_bn: 'ভর্তি অফিসে যোগাযোগ করুন।',
        date: '2026-11-10',
        url: '#contact',
      },
    ],
  },
  events: {
    fields: {
      title: 'Upcoming Events',
      title_bn: 'আসন্ন অনুষ্ঠান',
      button: 'View Calendar',
      button_bn: 'ক্যালেন্ডার দেখুন',
    },
    items: [
      {
        title: 'Annual Sports Competition',
        title_bn: 'বার্ষিক ক্রীড়া প্রতিযোগিতা',
        date: '2027-03-12',
        location: 'School Playground',
        location_bn: 'স্কুল মাঠ',
        time: '9:00 AM – 4:00 PM',
        url: '',
      },
      {
        title: 'Science Exhibition',
        title_bn: 'বিজ্ঞান প্রদর্শনী',
        date: '2027-03-21',
        location: 'School & College Campus',
        location_bn: 'ক্যাম্পাস',
        time: '10:00 AM – 3:00 PM',
        url: '',
      },
      {
        title: 'Independence Day Program',
        title_bn: 'স্বাধীনতা দিবস',
        date: '2027-03-26',
        location: 'Auditorium',
        location_bn: 'মিলনায়তন',
        time: '9:00 AM – 12:00 PM',
        url: '',
      },
    ],
  },
  campus: {
    fields: {
      title: 'Life at Our Campus',
      title_bn: 'আমাদের ক্যাম্পাস',
      description: 'A vibrant campus where learning goes beyond the classroom.',
      description_bn: 'শ্রেণিকক্ষের বাইরেও রয়েছে শেখার নানা সুযোগ।',
    },
    items: [
      card(
        'Library',
        'গ্রন্থাগার',
        'A rich collection of books for research and learning.',
        'জ্ঞানার্জন ও গবেষণার জন্য সমৃদ্ধ সংগ্রহ।',
        'photo:5',
        'BookOpen',
      ),
      card(
        'Computer Lab',
        'কম্পিউটার ল্যাব',
        'Hands-on digital learning with modern facilities.',
        'আধুনিক প্রযুক্তিতে হাতে কলমে শিক্ষা।',
        'photo:6',
        'Laptop',
      ),
      card(
        'Sports',
        'খেলাধুলা',
        'Opportunities to stay active, healthy and team-oriented.',
        'সুস্থতা ও দলগত দক্ষতার চর্চা।',
        'photo:7',
        'Trophy',
      ),
      card(
        'Science Laboratory',
        'বিজ্ঞানাগার',
        'Well-equipped labs for practical and experiential learning.',
        'ব্যবহারিক শিক্ষার জন্য সুসজ্জিত ল্যাব।',
        'photo:8',
        'FlaskConical',
      ),
    ],
  },
  why: {
    fields: {
      label: 'Why Choose Us',
      label_bn: 'আমাদের বিশেষত্ব',
      title: 'Why Choose Our School & College',
      title_bn: 'কেন আমাদের স্কুল ও কলেজ বেছে নেবেন',
    },
    items: [
      card(
        'Qualified Teachers',
        'দক্ষ শিক্ষক',
        'A dedicated and experienced teaching team.',
        'অভিজ্ঞ শিক্ষকমণ্ডলী।',
        '',
        'Users',
      ),
      card(
        'Digital Learning',
        'ডিজিটাল শিক্ষা',
        'ICT-enabled classrooms and modern learning support.',
        'প্রযুক্তিনির্ভর শ্রেণিকক্ষ।',
        '',
        'Laptop',
      ),
      card(
        'Safe & Disciplined Campus',
        'নিরাপদ ক্যাম্পাস',
        'A secure, inclusive and student-friendly environment.',
        'শিক্ষার্থীবান্ধব পরিবেশ।',
        '',
        'ShieldCheck',
      ),
      card(
        'Co-curricular Activities',
        'সহশিক্ষা কার্যক্রম',
        'Clubs, sports, cultural programs and various activities.',
        'খেলাধুলা ও সাংস্কৃতিক আয়োজন।',
        '',
        'Star',
      ),
    ],
  },
  news: {
    fields: {
      title: 'News & Updates',
      title_bn: 'খবর ও আপডেট',
      button: 'View All News',
      button_bn: 'সব খবর',
    },
    items: [
      {
        ...card(
          'International Mother Language Day Observed with Respect',
          'আন্তর্জাতিক মাতৃভাষা দিবস পালিত',
          'Students and teachers paid tribute to the language martyrs through a discussion, cultural program and floral offering.',
          'ভাষা শহীদদের প্রতি ফুল দিয়ে শ্রদ্ধা নিবেদন করেন শিক্ষক ও শিক্ষার্থীরা।',
          'photo:9',
          '',
        ),
        date: '2026-02-21',
      },
      {
        ...card(
          'Science Fair Showcases Students’ Creativity',
          'বিজ্ঞান মেলায় শিক্ষার্থীদের সৃজনশীলতা',
          'Students presented innovative projects at the annual science fair, drawing appreciation from teachers and visitors.',
          'বার্ষিক বিজ্ঞান মেলায় শিক্ষার্থীদের উদ্ভাবনী প্রকল্প প্রশংসা কুড়িয়েছে।',
          'photo:10',
          '',
        ),
        date: '2026-02-15',
      },
      {
        ...card(
          'Our Students Win Inter-School Football Championship',
          'আন্তঃবিদ্যালয় ফুটবলে চ্যাম্পিয়ন',
          'The school football team secured the championship title with a remarkable performance.',
          'দুর্দান্ত খেলায় শিরোপা জিতেছে আমাদের ফুটবল দল।',
          'photo:11',
          '',
        ),
        date: '2026-02-08',
      },
    ],
  },
  admission: {
    fields: {
      title: 'Admissions Open',
      title_bn: 'ভর্তি চলছে',
      description:
        'Admission for Primary, Secondary and Higher Secondary levels is now open for the 2027 session.',
      description_bn:
        '২০২৭ শিক্ষাবর্ষে প্রাথমিক, মাধ্যমিক ও উচ্চ মাধ্যমিকে ভর্তি চলছে।',
      button: 'Apply for Admission',
      button_bn: 'ভর্তির আবেদন',
      url: '#contact',
      image: 'photo:0',
    },
  },
  contact: {
    fields: {
      label: 'Get in Touch',
      label_bn: 'যোগাযোগ করুন',
      title: 'Contact Us',
      title_bn: 'যোগাযোগ',
      description:
        'We are here to assist you with admission, academics and any other inquiries.',
      description_bn: 'ভর্তি ও শিক্ষা সংক্রান্ত যেকোনো প্রশ্নে যোগাযোগ করুন।',
      address: 'House 12, Road 4, Dhanmondi, Dhaka-1205, Bangladesh',
      address_bn: 'বাড়ি ১২, রোড ৪, ধানমন্ডি, ঢাকা-১২০৫',
      phone: '+880 1712-345678',
      email: 'info@school.edu.bd',
      hours: 'Sun – Thu, 8:00 AM – 4:00 PM',
      hours_bn: 'রবি – বৃহস্পতি, সকাল ৮টা – বিকেল ৪টা',
      form: 'Send an Inquiry',
      form_bn: 'বার্তা পাঠান',
      nameLabel: 'Your Name',
      nameLabel_bn: 'নাম',
      phoneLabel: 'Phone Number',
      phoneLabel_bn: 'ফোন',
      emailLabel: 'Email Address',
      emailLabel_bn: 'ইমেইল',
      messageLabel: 'Your Message',
      messageLabel_bn: 'বার্তা',
      button: 'Send Message',
      button_bn: 'পাঠান',
    },
  },
  footer: {
    fields: {
      description:
        'A general education institution in Bangladesh dedicated to quality education, character building and holistic development of our students.',
      description_bn:
        'শিক্ষার্থীদের মানসম্মত শিক্ষা ও সার্বিক বিকাশে নিবেদিত একটি প্রতিষ্ঠান।',
      links: 'Useful Links',
      links_bn: 'প্রয়োজনীয় লিংক',
      portals: 'Portal Links',
      portals_bn: 'পোর্টাল লিংক',
      contact: 'Contact Information',
      contact_bn: 'যোগাযোগ',
      copyright: 'All rights reserved.',
      copyright_bn: 'সর্বস্বত্ব সংরক্ষিত।',
    },
    items: [
      link('Student Portal', 'শিক্ষার্থী', '/student'),
      link('Teacher Portal', 'শিক্ষক', '/teacher'),
      link('Parent Portal', 'অভিভাবক', '/parent'),
      link('Fees & Payments', 'ফি', '/parent/fees'),
      link('Certificate Verification', 'সনদ যাচাই', '#verify'),
    ],
  },
  social: { fields: {}, items: [] },
};
export const templates: Record<string, Fields> = {
  notices: {
    title: '',
    title_bn: '',
    description: '',
    description_bn: '',
    date: '',
    url: '',
  },
  social: { title: '', title_bn: '', url: '', icon: 'Globe' },
};
export function readPage(config: Config): Page {
  const page = structuredClone(defaults);
  const { site, contact, hero, about } = config;
  if (site?.schoolName && site.schoolName !== 'Our School') {
    page.header.fields.name = site.schoolName;
    page.header.fields.name_bn = site.schoolName_bn || site.schoolName;
  }
  if (site?.logoUrl) page.header.fields.logo = site.logoUrl;
  if (contact?.email) page.contact.fields.email = contact.email;
  if (contact?.phone && !contact.phone.includes('XXX'))
    page.contact.fields.phone = contact.phone;
  if (contact?.address && !contact.address.startsWith('School Address')) {
    page.contact.fields.address = contact.address;
    page.contact.fields.address_bn = contact.address;
  }
  if (hero?.imageUrl) page.hero.fields.image = hero.imageUrl;
  if (about?.imageUrl) page.about.fields.image = about.imageUrl;
  if (hero?.title && !hero.title.startsWith('Welcome to ')) {
    page.hero.fields.title = hero.title;
    page.hero.fields.accent = '';
  }
  if (hero?.subtitle && !hero.subtitle.startsWith('Quality education for'))
    page.hero.fields.description = hero.subtitle;
  for (const [key, block] of Object.entries(config.campus || {})) {
    if (page[key])
      page[key] = {
        ...block,
        fields: { ...page[key].fields, ...block.fields },
      };
  }
  return page;
}
