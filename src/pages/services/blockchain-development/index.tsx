import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';

import Head from 'next/head';
import FormTestimonial from '@/component/form/form';
import Blogs from '@/component/blogs/blogs';
import OurTeam from '@/component/our-team/our-team';
import FrequentlyAsk from '@/component/frequently-ask/frequently-ask';
import SliderOurSuccess from '@/component/slideroursuccess/SliderOurSucces';
import Achievements from '@/component/achievements/achievements';
import Breadcrumbs from '@/component/Breadcrumb/breadcrumb';
import Technology from '@/component/technology/technology';
import NextImage from '@/component/Image/NextImage';

export default function BlockchainDevelopment({ ...props }) {
  const breadcrumbs: any = {
    parentFolder: 'Services',
    parentFolderLink: '/blockchain-development',
    title: 'Blockchain Development',
  };
  return (
    <>
      <Head>
        <title>
          Blockchain Development Services | Rootficus Information Technology
        </title>
        <meta
          name="description"
          content="Unlock the potential of decentralized technology with our Blockchain development services at Rootficus Information Technology. We specialize in building secure and scalable blockchain solutions."
        />

        <meta
          property="og:title"
          content="Blockchain Development Services | Rootficus Information Technology"
        />
        <meta
          property="og:alternate:title"
          content="Top Blockchain Development Company"
        />
        <meta
          property="og:alternate:title"
          content="Expert Blockchain Developers"
        />
        <meta
          property="og:alternate:title"
          content="Decentralized Technology Solutions"
        />
        <meta
          property="og:alternate:title"
          content="Secure and Scalable Blockchain Development"
        />
        <meta
          property="og:description"
          content="Unlock the potential of decentralized technology with our Blockchain development services at Rootficus Information Technology. We specialize in building secure and scalable blockchain solutions."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:site_name"
          content="Rootficus Information Technology"
        />
        <meta
          property="og:url"
          content="https://www.rootficus.com/blockchain-development"
        />
        <meta
          property="og:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@rootficusIT" />
        <meta name="twitter:creator" content="@rootficus" />
        <meta
          name="twitter:title"
          content="Blockchain Development Services | Rootficus Information Technology"
        />
        <meta
          name="twitter:description"
          content="Unlock the potential of decentralized technology with our Blockchain development services at Rootficus Information Technology. We specialize in building secure and scalable blockchain solutions."
        />
        <meta
          name="twitter:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta name="linkedin:card" content="summary_large_image" />
        <meta name="linkedin:site" content="@rootficus" />
        <meta name="linkedin:creator" content="@rootficus" />
        <meta
          name="linkedin:title"
          content="Blockchain Development Services | Rootficus Information Technology"
        />
        <meta
          name="linkedin:description"
          content="Unlock the potential of decentralized technology with our Blockchain development services at Rootficus Information Technology. We specialize in building secure and scalable blockchain solutions."
        />
        <meta
          name="linkedin:image"
          content="https://www.rootficus.com/images/NEW-FAVICON-RF.png"
        />

        <meta
          name="keywords"
          content="Blockchain development services, decentralized technology, blockchain solutions, Rootficus Information Technology"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://www.rootficus.com/blockchain-development"
        />
        <link
          rel="icon"
          href="/images/NEW-FAVICON-RF.png"
          type="image/x-icon"
        />
        <link
          rel="shortcut icon"
          href="/images/NEW-FAVICON-RF.png"
          type="image/x-icon"
        />
      </Head>

      <Header></Header>

      <div className="blockchain-development">
        <section className="rf-development-banner">
          <div className="container">
            <div className="row align-items-center justify-content-end">
              <div className="col-xl-6">
                <div className="content">
                  <Breadcrumbs obj={breadcrumbs}></Breadcrumbs>

                  <h2>
                    <span>India's Leading-Edge</span> Blockchain{' '}
                    <span> Solutions </span>
                  </h2>
                  <p>
                    Embark on a journey of unmatched growth and innovation for
                    your brand with our state-of-the-art Blockchain solutions.
                    Meticulously crafted, our services guarantee exceptional
                    operational experiences, paving the path for your business's
                    remarkable success.
                  </p>
                  <div className="banner-btn">
                    <a href="#form">
                      Consult Our Blockchain Development Team{' '}
                      <NextImage src="/images/Arrow - Right.png" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="team-success-bg">
          <section className="deploy-adroid-team">
            <div className="container">
              <div className="head-content">
                <h2>
                  Deploy <span>Blockchain Development</span> Team with Specific
                  Skill Set
                </h2>
                <p>
                  At RootFicus, we can assist you in finding the best custom
                  software developer match. To understand and value your
                  company's fundamental needs and create solutions in line with
                  those needs, you need a trustworthy specialist, and we offer
                  you the opportunity to handpick the best software specialists
                  from our giant pool of talented software developers carrying
                  immense experience in specific technologies listed below:{' '}
                </p>
              </div>
              <div className="team-skills">
                <div className="row">
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Solidity.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Solidity</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Smart-Contract-Development.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Smart Contract Development</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Ethereum.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Ethereum</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Blockchain-Architecture-Understanding.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Blockchain Architecture Understanding</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Distributed-Ledger-Expertise.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Distributed Ledger Expertise</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Hyperledger-Fabric.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Hyperledger Fabric</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Node-js.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Node.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Truffle-Framework.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Truffle Framework</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Web3-js-or-ethers-js.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Web3.js or ethers.js</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Cryptography-Fundamentals.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Cryptography Fundamentals</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Consensus-Algorithms-Knowledge.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Consensus Algorithms Knowledge</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/IPFS-InterPlanetary-File-System.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>IPFS (InterPlanetary File System)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Bitcoin.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Bitcoin Blockchain Understanding</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage
                          src="/images/Security-Practices.png"
                          alt=""
                        />
                      </div>
                      <div className="skill-name">
                        <h3>Security Practices in Blockchain</h3>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-xl-4 col-md-6">
                    <div className="skill">
                      <div className="skill-img">
                        <NextImage src="/images/Git-and-Version.png" alt="" />
                      </div>
                      <div className="skill-name">
                        <h3>Git and Version Control Systems</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <SliderOurSuccess />
        </div>

        <section className="android-expert">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6">
                <div className="image">
                  <NextImage src="/images/Image78.png" alt="" />
                </div>
              </div>
              <div className="col-xl-6">
                <div className="content">
                  <h2>
                    <span> Engage Our Expert Developers </span> for Next-Gen
                    Blockchain <span>Solutions</span>
                  </h2>
                  <p>
                    Prepare to enhance your solutions and make a mark in the
                    market! Let's collaborate for success by exploring
                    innovative blockchain development, ensuring superior user
                    experiences and digital prowess!
                  </p>
                  <div className="start-project-btn">
                    <a href="#form">
                      Start Your Blockchain Project Now{' '}
                      <NextImage src="/images/right-angle-arrow.png" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Technology />

        <Achievements />

        <FrequentlyAsk />

        <OurTeam />

        <Blogs />

        <FormTestimonial />
      </div>

      <Footer></Footer>
    </>
  );
}
