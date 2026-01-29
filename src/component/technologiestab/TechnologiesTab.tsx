// pages/index.tsx
import { useState } from 'react';
import NextImage from '../Image/NextImage';

export default function TechnologiesTab() {
  const [activeTab, setActiveTab] = useState<string>('sec');

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <div className="tab_block_main">
      <div className="row">
        <div className="col-xl-7">
          <div className="content">
            <h2>
              Technologies & Frameworks{' '}
              <span>
                <NextImage src="./images/arrow-down.svg" alt="" />
              </span>
            </h2>
            <p>
              As an IT service provider, we specialize in collaborating with a
              diverse array of technologies and industries. It's important to
              mention that our expertise goes beyond what's listed, so feel free
              to explore your unique needs with us.
            </p>
          </div>
          <ul className="tab_options" id="content_res_menu">
            <li>
              <a
                className={activeTab === 'four' ? 'active' : ''}
                onClick={() => handleTabClick('four')}
                href="#"
              >
                Design tools
              </a>
            </li>
            <li>
              <a
                className={activeTab === 'third' ? 'active' : ''}
                onClick={() => handleTabClick('third')}
                href="#"
              >
                Database
              </a>
            </li>
            <li>
              <a
                className={activeTab === 'sec' ? 'active' : ''}
                onClick={() => handleTabClick('sec')}
                href="#"
              >
                Cross platform
              </a>
            </li>
            <li>
              <a
                className={activeTab === 'first' ? 'active' : ''}
                onClick={() => handleTabClick('first')}
                href="#"
              >
                ios
              </a>
            </li>
            <li>
              <a
                className={activeTab === 'five' ? 'active' : ''}
                onClick={() => handleTabClick('five')}
                href="#"
              >
                Android
              </a>
            </li>
          </ul>
          <div className="tab_content">
            <div
              className={`tab_block ${activeTab === 'first' ? 'active' : ''}`}
              id="first"
            >
              <div className="row">
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage
                      src="./images/Objective-C.png"
                      alt="Objective-C"
                    />
                    <h3>Objective-C</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/Swift.png" alt="Swift" />
                    <h3>Swift</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/X-Code.png" alt="X-Code" />
                    <h3>X-Code</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/appcode.png" alt="AppCode" />
                    <h3>AppCode</h3>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'sec' ? 'active' : ''}`}
              id="sec"
            >
              <div className="row">
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/flutter.png" alt="Flutter" />
                    <h3>Flutter</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/react.png" alt="React Native" />
                    <h3>React Native</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/javascript.png" alt="JavaScript" />
                    <h3>JavaScript</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/html.png" alt="HTML5" />
                    <h3>HTML5</h3>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'third' ? 'active' : ''}`}
              id="third"
            >
              <div className="row">
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/MySQL.png" alt="MySQL" />
                    <h3>MySQL</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/mongoDB.png" alt="mongoDB" />
                    <h3>mongoDB</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/PostgreSQL.png" alt="PostgreSQL" />
                    <h3>PostgreSQL</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/Amazon-RDS.png" alt="Amazon RDS" />
                    <h3>Amazon RDS</h3>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'four' ? 'active' : ''}`}
              id="four"
            >
              <div className="row">
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/Figma.png" alt="Figma" />
                    <h3>Figma</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage
                      src="./images/Adobe-Photoshop.png"
                      alt="Adobe Photoshop"
                    />
                    <h3>Adobe Photoshop</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage
                      src="./images/Adobe-Illustrator.png"
                      alt="Adobe Illustrator"
                    />
                    <h3>Adobe Illustrator</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/Framer.png" alt="Framer" />
                    <h3>Framer</h3>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'five' ? 'active' : ''}`}
              id="five"
            >
              <div className="row">
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/Java.png" alt="Java" />
                    <h3>Java</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/Kotlin.png" alt="Kotlin" />
                    <h3>Kotlin</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage
                      src="./images/Android-Studio.png"
                      alt="Android Studio"
                    />
                    <h3>Android Studio</h3>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="technology">
                    <NextImage src="./images/ktor.png" alt="Ktor" />
                    <h3>Ktor</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-5">
          <div className="tab_content">
            <div
              className={`tab_block ${activeTab === 'first' ? 'active' : ''}`}
              id="first"
            >
              <div className="image">
                <NextImage src="./images/ios-tab-img.png" alt="iOS" />
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'sec' ? 'active' : ''}`}
              id="sec"
            >
              <div className="image">
                <NextImage src="./images/technologies.png" alt="technologies" />
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'third' ? 'active' : ''}`}
              id="third"
            >
              <div className="image">
                <NextImage src="./images/database-tab-img.png" alt="database" />
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'four' ? 'active' : ''}`}
              id="four"
            >
              <div className="image">
                <NextImage
                  src="./images/design-tool-tab-img.png"
                  alt="Design Tool"
                />
              </div>
            </div>
            <div
              className={`tab_block ${activeTab === 'five' ? 'active' : ''}`}
              id="five"
            >
              <div className="image">
                <NextImage src="./images/androind-tab-img.png" alt="Android" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
