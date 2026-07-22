import Landing from "@/components/ui/Body/Home/Landing";
import StatsSection from "@/components/ui/Body/Home/Stats";
import Community from "@/components/ui/Body/Home/Community";
import CourseCards from "@/components/ui/Body/Home/Courses";
import SwiperPass from "@/components/ui/Body/Home/swiper";
import ResultCard from "@/components/ui/Body/Home/ResultCard";
import "animate.css";
import FAQ from "@/components/ui/FAQ";


const homeFaqs = [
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
      "PASS The Excellence offers quality German language classes at the most affordable prices. Please refer to our Courses page for detailed information on the cost, time, and duration of each class level.",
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
];

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-6 md:py-12 lg:py-16 xl:py-24">
      <div className="w-full max-w-[1400px] ">
        {/* TOP SECTION */}
        <Landing />
        <CourseCards />
        <StatsSection />
        <Community />
        {/* PASS CARD SECTION */}
        <SwiperPass />
        <div className="mt-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
            Our Results Speak!
          </h2>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10 place-items-center">
            <ResultCard
              imageSrc="/narayan.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B1 Passed</span>}
            />
            <ResultCard
              imageSrc="/nirajan.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B2 Passed</span>}
            />
            <ResultCard
              imageSrc="/prakash.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B1 Passed</span>}
            />
            <ResultCard
              imageSrc="/anjali.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B1 Passed</span>}
            />
            <ResultCard
              imageSrc="/shubham.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B1 Passed</span>}
            />
            <ResultCard
              imageSrc="/nabaraj.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B1 Passed</span>}
            />
            <ResultCard
              imageSrc="/aarati.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ A1 Passed</span>}
            />
            <ResultCard
              imageSrc="/gourav.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B2 Passed</span>}
            />
            <ResultCard
              imageSrc="/bikash.png"
              altText="Student Result"
              captionText="Our recent results"
              displayOverlayContent
              overlayContent={<span>⭐ B1 Passed</span>}
            />
          </div>
          <h2 className="text-lg text-gray-600 text-center mt-6 p-2 ">
            +Many More
          </h2>
        </div>
        <FAQ
          data={homeFaqs}
          title="Course Details"
          description="Find answers to common questions about our online classes."
        />
      </div>
    </main>
  );
}
