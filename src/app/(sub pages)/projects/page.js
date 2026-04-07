import Image from "next/image";
import bg from "../../../../public/background/projects-background.png";
import ProjectList from "@/components/projects";
import { projectsData } from "../../data";
import RenderModel from "@/components/RenderModel";
// import Staff from "@/components/models/Staff";
import dynamic from "next/dynamic";
import ItemLayout from "@/components/about/ItemLayout";
const Staff = dynamic(() => import("@/components/models/Staff"), {
  ssr: false,
});

export const metadata = {
  title: "Projects",
};

export default function Home() {
  return (
    <>
      <Image
        src={bg}
        alt="Next.js Portfolio website's about page background image"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
        priority
        sizes="100vw"
      />

      {/* <ProjectList projects={projectsData} />  */}
      <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >
          <h1 className="  text-xl md:text-2xl text-left w-full capitalize text-center">
           Zeen | Senior Full Stack Developer | 2023 – 2025 | Ross, California, United States
          </h1>
          <p className="font-light  text-xs sm:text-sm md:text-base italic mt-3">
            <a href="https://www.pinterest.com" target="_blank">Proejct : Pinterest</a><br/>
            Pinterest is a visual search and publishing platform where users discover, save, and share ideas through images (Pins) organized into boards.<br/>
            Pinterest uses a full-stack system = React frontend + microservices backend + ML recommendation engine + search system + massive image
            infrastructure
          </p>
          <p className="font-light  text-xs sm:text-sm md:text-base   ">
            PROFESSIONAL EXPERIENCE<br/>
            •Built responsive and high-performance UI components using React, focusing on smooth scrolling, fast image loading, and an intuitive experience
            for browsing and saving Pins.<br/>
            •Implemented state management and optimized rendering to handle large datasets efficiently.<br/>
            •Designed and developed scalable microservices using Node.js to manage user data, Pins, boards, and interactions. <br/>
            •Created RESTful APIs and ensured efficient communication between services and worked with databases to store user activity, metadata, and content relationships.<br/>
            •Optimized queries and indexing to handle high traffic and large-scale data efficiently.<br/>
            •Collaborated with ML engineers to integrate recommendation systems and search functionality and using Python-based services, we delivered
            personalized feeds and improved content discovery through ranking algorithms.<br/>
            •Optimized image storage, compression, and delivery using scalable storage systems and CDNs, ensuring fast load times and high availability for
            millions of images.<br/>
            •Supported CI/CD pipelines, automated deployments, and monitored system performance in cloud environments to ensure stability and scalability.<br/>
            •Continuously analyzed system performance, reduced latency, improved API response times, and ensured the platform could scale to support
            millions of users.
          </p>
      </ItemLayout>
      <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start mt-10"
          }
        >
          <h1 className="  text-xl md:text-2xl text-left w-full capitalize text-center">
            Bench | Full Stack Developer | 2022 – 2023 | Vancouver, Canada
          </h1>
          <p className="font-light  text-xs sm:text-sm md:text-base italic mt-3">
            <a href="https://quickbooks.intuit.com" target="_blank">Proejct : QuickBooks</a><br/>
            Online bookkeeping software, quickbooks is a cloud-based application that helps businesses record, organize, and manage their financial transactions
            automatically.<br/>
            QuickBooks uses a full-stack enterprise architecture = React frontend + Java/Node backend + microservices + SQL databases + banking APIs + cloud
            infrastructure.
          </p>
          <p className="font-light  text-xs sm:text-sm md:text-base  text-left ">
            PROFESSIONAL EXPERIENCE<br/>
            •Developed secure and user-friendly interfaces using React, focusing on dashboards, financial reports, and data visualization.<br/>
            •Ensured accuracy in displaying financial data and optimized performance for smooth user experience.<br/>
            •Built scalable backend services using Node.js, handling transaction processing, user authentication, and financial logic.<br/>
            •Designed RESTful APIs to support secure communication between services.<br/>
            • Worked with SQL databases to store financial records, ensuring data integrity, consistency, and efficient querying and implemented indexing and
            optimized queries for high performance and integrated banking APIs to securely fetch transaction data, ensuring proper encryption and compliance with financial standards.<br/>
            •Implemented strong security practices including authentication, authorization, data encryption, and secure API handling to protect sensitive
            financial information.
          </p>
      </ItemLayout>
      <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start mt-10"
          }
        >
          <h1 className="  text-xl md:text-2xl text-left w-full capitalize text-center">
            Convoy | Full Stack Developer | 2021 – 2022 | Seattle, Washington, United States
          </h1>
          <p className="font-light  text-xs sm:text-sm md:text-base italic mt-3">
            <a href="https://convoy.com" target="_blank">Proejct : Digital freight platform</a><br/>
            A digital freight platform is a software system that connects companies that need to ship goods with truck drivers who can deliver them — automatically and it was a full SaaS + marketplace platform.
            <br/>
            Convoy’s full-stack system = React frontend + mobile apps + microservices backend + matching algorithms + real-time data + AWS cloud, powering a digital freight marketplace  
          </p>
          <p className="font-light  text-xs sm:text-sm md:text-base  text-left ">
            PROFESSIONAL EXPERIENCE<br/>
           •Built responsive and intuitive interfaces using React, ensuring users could easily post loads, view shipment details, and track deliveries by
            emphasizing clean design, accessibility, and consistency across the platform.<br/>
            •Designed reusable and modular components (e.g., load cards, tracking panels, dashboards) to ensure scalability and maintainability across
            different parts of the application.<br/>
            •Implemented efficient state management (using tools like Redux or Context API) to handle complex data flows such as real-time shipment
            updates, user actions, and system notifications.<br/>
            •Integrated WebSockets and event-driven APIs to display live updates for shipment status, driver location, and load matching. I ensured smooth UI
            updates without performance lag.<br/>
            •Optimized application performance through lazy loading, code splitting, memorization, and efficient rendering techniques to handle large
            datasets and frequent updates.<br/>
            •Connected frontend components with backend microservices via RESTful APIs, handling data fetching, error states, and loading indicators to
            ensure a seamless user experience.<br/>
            •Performed unit and integration testing for UI components, fixed bugs, and ensured consistent behavior across browsers and devices.
          </p>
      </ItemLayout>
      <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start mt-10"
          }
        >
          <h1 className="  text-xl md:text-2xl text-left w-full capitalize text-center">
            Wingback | Frontend Developer | 2019 – 2021 | San Francisco, United States
          </h1>
          <p className="font-light  text-xs sm:text-sm md:text-base italic mt-3">
            <a href="https://www.wingback.com" target="_blank">Proejct : Wingback</a><br/>
           Wingback is a full-stack SaaS pricing + billing platform—basically infrastructure for monetizing SaaS products.<br/>

          Wingback’s full-stack tech = React frontend + Node.js backend + pricing/billing engine + PostgreSQL + Stripe + AWS, built as a SaaS monetization infrastructure platform
          </p>
          <p className="font-light  text-xs sm:text-sm md:text-base  text-left ">
            PROFESSIONAL EXPERIENCE<br/>
            •Builted responsive dashboards using React, enabling users to create pricing plans, manage subscriptions, and view billing data with clarity and ease
            and developed reusable components such as pricing tables, billing forms, and invoice views to ensure consistency and scalability across the platform.<br/>
            •Connected the frontend to backend APIs to fetch and update billing and usage data, handling loading states, errors, and data validation.<br/>
            •Implemented charts and analytics dashboards to display revenue, usage metrics, and customer activity in a simple and understandable way.<br/>
            •Managed complex UI states related to subscriptions, billing cycles, and pricing configurations to ensure smooth user interactions.<br/>
            •Optimized rendering, implemented lazy loading, and ensured fast performance when handling large datasets.
          </p>
      </ItemLayout>
      <div className="flex items-center justify-center fixed  top-16  lg:top-20 -translate-x-1/2 lg:translate-x-0 -z-10 left-1/2 lg:-left-24 h-screen">
        <RenderModel>
          <Staff />
        </RenderModel>
      </div>
    </>
  );
}
