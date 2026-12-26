import { useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Plus } from "lucide-react";
import { Dots } from "./Dots";
import { certificates, email, github, linkedin } from "./work";

function Contact() {
  const [message, setMessage] = useState("");
  const address = useRef<HTMLAnchorElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address.current!);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setMessage("Select Copy to save the address");
    }
    window.setTimeout(() => setMessage(""), 3000);
  }
  return (
    <footer className="section" id="contact">
      <div className="section-head">
        <h2>
          <Dots name="marker" />
          Contact
        </h2>
      </div>
      <div className="address">
        <a ref={address} href={`mailto:${email}`}>
          {email}
        </a>
        <button
          onClick={copy}
          aria-label="Copy email address"
          title="Copy email address"
        >
          {message === "Copied" ? <Check /> : <Copy />}
        </button>
        <span role="status">{message}</span>
      </div>
      <div className="foot-links">
        <a href={github}>
          GitHub <ArrowUpRight />
        </a>
        <a href={linkedin}>
          LinkedIn <ArrowUpRight />
        </a>
        <a href="tel:+201020065576">
          Phone <ArrowUpRight />
        </a>
        <a href="#hero">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}

export function Profile() {
  return (
    <>
      <section id="experience" className="section profile">
        <div className="section-head">
          <h2>
            <Dots name="marker" />
            Experience
          </h2>
        </div>
        <div>
          <article>
            <h3>Clixsys</h3>
            <div className="role">
              Software &amp; IoT Engineering Intern{" "}
              <time>Jul 2025 – Nov 2026</time>
            </div>
            <p>
              I helped build three iOS and Android apps used by over 10,000
              people. For the home automation app, I connected a voice assistant
              to the device APIs using LangChain and GPT. A typical request took
              about two seconds.
            </p>
            <p>
              I wrote the ESP32 firmware that opens car barriers at Stone
              Residence and Stone Park. Residents can use Bluetooth, an RFID
              card or a QR code.
            </p>
            <p>
              For smart homes, I grouped lights, shutters and air conditioning
              under one MQTT node. That cut the number of controller boards per
              room by about 70%.
            </p>
          </article>
          <article>
            <h3>National Telecommunication Institute</h3>
            <div className="role">
              Embedded Systems Trainee <time>Aug – Sep 2025</time>
            </div>
            <p>
              I designed a safety system for electric vehicles with two
              independent STM32 controllers. It reported telemetry over CAN and
              responded to faults in under 10 milliseconds. I also programmed
              AVR peripherals in C.
            </p>
          </article>
        </div>
      </section>
      <section id="about" className="section profile">
        <div className="section-head">
          <h2>
            <Dots name="marker" />
            About me
          </h2>
        </div>
        <div>
          <p>
            I’m studying electronics and communication engineering at the Arab
            Academy for Science, Technology and Maritime Transport in Egypt. I
            expect to graduate in 2027.
          </p>
          <p>
            I’m especially interested in what happens when a model has to fit on
            a small board. Getting MobileNetV2 to run on an ESP32-CAM meant
            tracking down why it ran out of memory, then making sure the
            firmware actually used its predictions.
          </p>
          <p>
            In my spare time I play first-person shooters. I’ve also tried
            building my own pointing device, a ring that moves the cursor when I
            tilt my hand.
          </p>
          <details id="certifications">
            <summary>
              Certificates <Plus size={20} />
            </summary>
            {certificates.map(([title, issuer, url]) => (
              <a key={title} href={url}>
                {title}
                <span>{issuer}</span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </details>
        </div>
      </section>
      <Contact />
    </>
  );
}
