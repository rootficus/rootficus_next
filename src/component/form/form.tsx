import Link from "next/link";
import { useState } from "react";
import NextImage from "../Image/NextImage";

export default function FormTestimonial() {
  const [formData, setFormData] = useState({
    email: "",
    firstname: "",
    phone: "",
    notes: "",
    budget: "",
    // company: "RootFicus",
    // website: "rootficus.com",
    // lifecyclestage: "lead",
  });
  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted with data:", formData);
    // You can send a request to your API endpoint here
    contactData();
    e.target.reset();
  };
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const [response, setResponse] = useState();
  const [responseMeasse, setResponseMessage] = useState("");
  const contactData = async () => {
    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          full_name: formData.firstname,
          contact_number: formData.phone,
          about_project: formData.notes,
          budget: formData.budget,
          // company: formData.company,
          // website: formData.website,
          // lifecyclestage: formData.lifecyclestage,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      if (response.ok) {
        setResponseMessage(
          "Thank you for getting in touch, we will reach back to you in a short time."
        );
        console.log(responseMeasse);
      }
      const data = await response.json();
      if (data.status == 201) {
        setResponseMessage(
          "Your request has been processed successfully. We appreciate your trust in our services."
        );
      } else if (data.status == 409) {
        setResponseMessage("Data already exist.Please add diffrent email ID.");
      }
      setResponse(data);
    } catch (error: any) {
      console.error("Error making API request:", error.message);
    }
  };

  return (
    <section id="form" className="form-n-testimonial">
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            <div className="contact-form">
              <h2>Start growing your business with us</h2>
              {responseMeasse && <p className="message">{responseMeasse}</p>}
              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <input
                    type="text"
                    name="firstname"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <input
                    type="number"
                    placeholder="Contact Number"
                    name="phone"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <textarea
                    name="notes"
                    id=""
                    placeholder="About Project"
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="form-field budget-field">
                  <div className="budget">
                    <select
                      name="budget"
                      id=""
                      onChange={handleChange}
                      required
                    >
                      <option value="">Budget</option>
                      <option value="$2k - 5k">
                        $2k - 5k (Good for design only)
                      </option>
                      <option value="$5k - 15k">
                        $5k - 15k (Good for MVP for proprietorship)
                      </option>
                      <option value="$15 - 35k">
                        $15 - 35k (Good for custom web app development)
                      </option>
                      <option value="$35 - 60k">
                        $35 - 60k (Good for custom mobile app development)
                      </option>
                      <option value="$60k - 100k">
                        $60k - 100k ( Good for enterprise project)
                      </option>
                      <option value="$100k +">$100k +</option>
                    </select>
                  </div>
                  {/* <div className="checkbox-field">
                    <p><input type="checkbox" /> <span className="check"><i className="fa-solid fa-check"></i></span> <span> I also need a NDA</span></p>
                  </div> */}
                </div>
                <div className="form-field">
                  <div className="privacy-policy">
                    <p>
                      By sending this form I confirm that I have read and accept
                      the <Link href="/privacy-policy">Privacy Policy</Link>
                    </p>
                  </div>
                  <div className="submit-btn">
                    <button type="submit" className="btn-effect">
                      <span>Send Message</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-xl-6">
            <div className="testimonial">
              <div
                id="carouselExampleCaptions"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-indicators">
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="0"
                    className="active"
                    aria-current="true"
                    aria-label="Slide 1"
                  ></button>
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="1"
                    aria-label="Slide 2"
                  ></button>
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="2"
                    aria-label="Slide 3"
                  ></button>
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="3"
                    aria-label="Slide 4"
                  ></button>
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="4"
                    aria-label="Slide 5"
                  ></button>
                </div>
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <div className="testimonial-deatil">
                      <div className="testimonial-img">
                        <NextImage
                          src="/images/no-profile-image.png"
                          alt="Rootficus Reviews"
                        />
                      </div>
                      <div className="testimonial-n">
                        <div className="location">
                          <NextImage
                            src="/images/us-flag.png"
                            alt="Rootficus Reviews"
                          />
                          <span>US</span>
                        </div>
                        <h2 className="name">Alex Deo</h2>
                        <p className="about"></p>
                      </div>
                    </div>
                    <div className="review">
                      <p>
                        “It was a positive experience collaborating with
                        Rootficus Agency. I had the opportunity to work with
                        them, and I plan to engage their services for my future
                        needs. I highly recommend Rootficus Agency if you are in
                        search of a dependable developer."
                      </p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <div className="testimonial-deatil">
                      <div className="testimonial-img">
                        <NextImage
                          src="/images/no-profile-image.png"
                          alt="Rootficus Reviews"
                        />
                      </div>
                      <div className="testimonial-n">
                        <div className="location">
                          <NextImage
                            src="/images/ind-flag.png"
                            alt="Rootficus Reviews"
                          />
                          <span>India</span>
                        </div>
                        <h2 className="name">Ankush Mehra </h2>
                        <p className="about"></p>
                      </div>
                    </div>
                    <div className="review ">
                      <p>
                        “Rootficus Agency was easy to work with, and
                        communication was seamless. They provided valuable ideas
                        for the project. I would definitely hire them again."
                      </p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <div className="testimonial-deatil">
                      <div className="testimonial-img">
                        <NextImage
                          src="/images/testimonial.png"
                          alt="Root ficus Reviews"
                        />
                      </div>
                      <div className="testimonial-n">
                        <div className="location">
                          <NextImage
                            src="/images/dk.svg.png"
                            alt="Root ficus Reviews"
                          />
                          <span>Denmark</span>
                        </div>
                        <h2 className="name">Henrik Loop</h2>
                        <p className="about">CTO at Blockbuster, TDC</p>
                      </div>
                    </div>
                    <div className="review ">
                      <p>
                        “We’re very happy with Rootficus. They seem to work in
                        the way that we do, and we have a close collaboration
                        with them. Every day we talk to the developers and
                        outline what needs to be done."
                      </p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <div className="testimonial-deatil">
                      <div className="testimonial-img">
                        <NextImage
                          src="/images/no-profile-image.png"
                          alt="Root ficus Reviews"
                        />
                      </div>
                      <div className="testimonial-n">
                        <div className="location">
                          <NextImage
                            src="/images/us-flag.png"
                            alt="Root ficus Reviews"
                          />
                          <span>US</span>
                        </div>
                        <h2 className="name">David Duncan</h2>
                        <p className="about"></p>
                      </div>
                    </div>
                    <div className="review ">
                      <p>
                        “Working with Rootficus Agency was outstanding. They
                        completed my project promptly, and I found their work to
                        be both highly affordable and effective. Their English
                        communication skills were excellent. I would certainly
                        hire Rootficus Agency again."
                      </p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <div className="testimonial-deatil">
                      <div className="testimonial-img">
                        <NextImage
                          src="/images/Asteway-Negash.jpg"
                          alt="Root ficus Reviews"
                        />
                      </div>
                      <div className="testimonial-n">
                        <div className="location">
                          <NextImage
                            src="/images/us-flag.png"
                            alt="Root ficus Reviews"
                          />
                          <span>US</span>
                        </div>
                        <h2 className="name">Asteway Negash</h2>
                        <p className="about">
                          Managing Partner, Enable ET Consulting PLC.
                        </p>
                      </div>
                    </div>
                    <div className="review ">
                      <p>
                        "I am impressed by their ability to deliver high
                        quality, high impact software in the Telecom sector that
                        we are operating in Ethiopia with the tight deadline
                        that we have given them. They clearly understood our
                        requirements and delivered the software in an
                        exceptional and professional manner. They have my
                        highest recommendation."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
