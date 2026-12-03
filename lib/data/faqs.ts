export type FaqItem = {
  no: number;
  question: string;
  answer: string;
};

/** Questions shown in the homepage FAQ accordion (also fed to FAQPage JSON-LD). */
export const HOME_FAQS: readonly FaqItem[] = [
  {
    no: 11,
    question: "Where can I learn German online in Nepal?",
    answer:
      "PASS The Excellence teaches German online from A1 to B2 for students anywhere in Nepal and abroad. Classes are live, explained in Nepali and recorded, and you can join a free demo class before you enroll.",
  },
  {
    no: 12,
    question: "Can I learn German in Nepali?",
    answer:
      "Yes. At PASS The Excellence, German grammar is explained in Nepali, with German used for examples and practice, so beginners understand topics like der, die, das and the cases instead of memorising them.",
  },
  {
    no: 13,
    question: "Is there a free German level test I can take online?",
    answer:
      "Yes. PASS The Excellence has free, timed German level tests from A1 to C2 with instant scores and no sign-up, on the Level Tests page of the website.",
  },
  {
    no: 1,
    question: "When will the new batch start?",
    answer:
      "You can check the start dates and other new updates by clicking the Updates button on the Navbar of the website or by contacting directly to PASS The Excellence through our contact page.",
  },
  {
    no: 2,
    question: "Which level of German is needed to apply Ausbildung?",
    answer:
      "To apply for Ausbildung programs, a minimum of B1 level in German is typically required. However, some programs may require B2 or higher, depending on the field of study and the institution.",
  },
  {
    no: 3,
    question: "Where should we give our German Language exam?",
    answer:
      "You can give your German Language exam at recognized Goethe-Instituts, ÖSD, Telc, or other accredited language testing centers in Nepal or abroad.",
  },
  {
    no: 4,
    question: "How can we enroll in the online class of PASS The Excellence?",
    answer:
      "You can enroll in PASS The Excellence’s Online German Language classes by contacting us and attending a demo class. If you like the demo and wish to join our regular paid classes, you can complete the enrollment form by filling in your details, making the payment, and attaching the payment proof in the form.",
  },
  {
    no: 5,
    question: "Does PASS The Excellence provides physical classes ?",
    answer:
      "No, currently PASS The Excellence only provides online classes for German language learning.",
  },
  {
    no: 6,
    question: "Does PASS The Excellence provides private classes?",
    answer:
      "Yes, PASS The Excellence offers private personalize classes for students who prefer one-on-one instruction or in small groups. You can contact us to discuss your requirements and schedule private sessions. The fees for private classes may vary based on the timing and number of students.",
  },
  {
    no: 7,
    question:
      "What is the cost, time and duration of different German language classes at PASS The Excellence?",
    answer:
      "A1 costs रु 6,000 for 1.5 months; A2 (रु 8,000) and B1 (रु 10,000) run for 2 months each, and B2 costs रु 15,000 for 2.5 months. Please refer to our Courses page for the class schedule of each level.",
  },
  {
    no: 8,
    question: "Who are the German Language instructors at PASS The Excellence?",
    answer:
      " PASS The Excellence's has strong team of German Language instructors who are experienced and qualified in teaching German as a foreign language. Our instructors are dedicated to providing high-quality education and support to help students achieve their language learning goals. You can learn more about our instructors on the 'About Us' page of our website.",
  },
  {
    no: 9,
    question:
      "If we miss the live class, do we get the recordings of the recorded class??",
    answer:
      "Yes, at PASS The Excellence, if you miss a live class, you will have access to the recorded sessions. This allows you to catch up on the material covered during the live class at your convenience. We ensure that all our students have the resources they need to succeed in their German language learning journey.",
  },

  {
    no: 10,
    question: "Does PASS The Excellence provide exam preparation class?",
    answer:
      "Yes, PASS The Excellence is launching exam preparation classes to help students prepare for different German Langauge level exams such as A1, A2, B1 etc. These classes will focus on exam strategies, practice tests, and targeted skill development to ensure students are well-prepared for their language proficiency exams.",
  },
] as const;
