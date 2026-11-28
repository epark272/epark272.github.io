import { FaLinkedin, FaSignInAlt } from "react-icons/fa";
import { Page } from "../../common/page/Page";

function Home() {
  return (
    <Page
      contentMain={
        <div className="flex flex-col items-center text-center">
          <section className="flex flex-col items-center">
            <h1 className="text-xl font-semibold">Hello, and welcome.</h1>
            <p className="mt-2 text-base-content/70">I'd be happy to connect.</p>
            <a
              className="linkedin-link btn btn-sm mt-4 border-2 border-[#005893] bg-white hover:bg-[#005893] dark:border-white dark:bg-[#004471] dark:hover:bg-white"
              href="https://www.linkedin.com/in/edwardpark272/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile (opens in new window)"
            >
              <FaLinkedin size={16} aria-hidden="true" />
              LinkedIn
            </a>
          </section>

          <section className="mt-8 flex flex-col items-center">
            <p className="text-sm text-base-content/80">If I manage your IT, use the portal below.</p>
            <a
              className="portal-link btn btn-sm mt-3 border-2 border-black bg-white hover:bg-black dark:border-white dark:bg-black dark:hover:bg-white"
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open IT portal (opens in new window)"
            >
              <FaSignInAlt size={16} aria-hidden="true" />
              Portal
            </a>
          </section>
        </div>
      }
    />
  );
}

export default Home;