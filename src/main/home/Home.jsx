import { FaLinkedin, FaSignInAlt } from "react-icons/fa";
import { Button } from "../../common/button/Button";
import { Page } from "../../common/page/Page";

function Home() {
  return (
    <Page
      contentMain={
        <div className="flex flex-col items-center text-center">
          <section className="flex flex-col items-center">
            <h1 className="text-xl font-semibold">Hello, and welcome.</h1>
            <p className="mt-2 text-base-content/70">I'd be happy to connect.</p>
            <Button
              variant="linkedin"
              href="https://www.linkedin.com/in/edwardpark272/"
              ariaLabel="Visit my LinkedIn profile (opens in new window)"
              icon={<FaLinkedin className="block h-4 w-4" aria-hidden="true" />}
            >
              LinkedIn
            </Button>
          </section>

          <section className="mt-8 flex flex-col items-center">
            <p className="text-sm text-base-content/80">If I manage your IT, use the portal below.</p>
            <Button
              variant="portal"
              href="http://192.168.71.1:8088"
              ariaLabel="Open IT portal (opens in new window)"
              icon={<FaSignInAlt className="block h-4 w-4" aria-hidden="true" />}
              includeThemeQuery
            >
              Portal (LAN)
            </Button>
          </section>
        </div>
      }
    />
  );
}

export default Home;