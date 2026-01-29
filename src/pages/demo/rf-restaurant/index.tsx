import Head from "next/head";
import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import styles from "./Menu.module.scss";
import { Header } from "@/layout/header";
import NextImage from "@/component/Image/NextImage";
import { Footer } from "@/layout/footer";

export async function getServerSideProps() {
  try {
    const menus = await fetch(
      `https://cloudapi.rootficus.com/api/v1/vendor/get_menu`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "cus_R7RdGz7Il8D9fD",
        },
        body: JSON.stringify({}),
      }
    );
    const menuData = await menus.json();
    return { props: { menuData } };
  } catch (err) {
    return { props: { menuData: [] } };
  }
}

export default function Menus({ ...props }) {
  const [mainTab, setMainTab] = useState(1);
  const [menuList, setMenuList] = useState([]);
  const [sweetList, setSweetList] = useState(null);
  const [noSweetList, setNoSweetList] = useState(null);
  const { menuData } = props;

  const is_sweets = mainTab === 2;

  useEffect(() => {
    if (menuData) {
      // Separate arrays by type
      const { with_sweets, no_sweets } = menuData?.data?.reduce(
        (acc, item) => {
          if (item.description === "sweets") {
            acc.with_sweets.push(item);
          } else {
            acc.no_sweets.push(item);
          }
          return acc;
        },
        { with_sweets: [], no_sweets: [] }
      );
      setSweetList(with_sweets);
      setNoSweetList(no_sweets);
    }
  }, [menuData]);

  useEffect(() => {
    if (mainTab && sweetList)
      setMenuList(mainTab === 1 ? noSweetList : sweetList);
  }, [mainTab, sweetList, noSweetList]);

  return (
    <>
      <Head>
        <title>Menu | RF</title>
        <meta
          name="description"
          content="Explore RF Restaurant menu featuring authentic Indian food in NE Calgary. Discover a variety of vegetarian dishes, pure veg meals, and traditional sweets from our sweet shop. "
        />
      </Head>
      <Header />
      <main className={styles.main}>
        <section className={styles.banner}>
          <Container>
            <Row className={styles.row}>
              <Col xl={5} md={6}>
                <div className={styles.content_wrapper}>
                  <h2>
                    RF Restaurant Provides
                    <span>
                      Delicious <span>Menu</span>
                    </span>
                  </h2>
                  <p>
                    Wondering what makes RF Restaurant the top restaurant in
                    Mohali? It&apos;s our menu! Embark on a delightful culinary
                    journey that highlights Canada&apos;s rich flavors,
                    including regional specialties you&apos;ll absolutely love.
                  </p>
                </div>
              </Col>
              <Col xl={7} md={6}>
                <div className={styles.image_wrapper}>
                  <NextImage src="/images/menuBanner.jpg" alt="" />
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* <section>
          <Marquee className="bg-dark">
            <div className={styles.marq}>
              <h5 className={styles.op5}>Explore Menu Below</h5>

              <h5 className={styles.op}>Explore Menu Below</h5>

              <h5 className={styles.op5}>Explore Menu Below</h5>

              <h5 className={styles.op}>Explore Menu Below</h5>

              <h5 className={styles.op5}>Explore Menu Below</h5>

              <h5 className={styles.op}>Explore Menu Below</h5>

              <h5 className={styles.op5}>Explore Menu Below</h5>

              <h5 className={styles.op}>Explore Menu Below</h5>

              <h5 className={styles.op5}>Explore Menu Below</h5>

              <h5 className={styles.op5}>Explore Menu Below</h5>

              <h5 className={styles.op}>Explore Menu Below</h5>
            </div>
          </Marquee>
        </section> */}

        <section className={styles.menu}>
          <Container className={styles.container}>
            <div className={styles.main_tabs}>
              <button
                className={mainTab === 1 ? styles.active : ""}
                onClick={() => setMainTab(1)}
              >
                Main course
              </button>
              <button
                className={mainTab === 2 ? styles.active : ""}
                onClick={() => setMainTab(2)}
              >
                Sweets
              </button>
            </div>

            {menuList?.length ? (
              <Tabs>
                <div className={styles.wrapper}>
                  <div className={styles.categories}>
                    <h2>{is_sweets ? "SWEETS MENU" : "MENU"}</h2>
                    <TabList className={styles.name}>
                      {menuList?.map((item) => (
                        <Tab
                          className={styles.item}
                          selectedClassName={styles.active}
                          key={item?.category_id}
                        >
                          <span>{item.title}</span>
                        </Tab>
                      ))}
                      {/* <li className={styles.item}>
                    <span>SMALLS + SHARING</span>
                  </li> */}
                    </TabList>
                  </div>

                  <div className={styles.sub_categories}>
                    {menuList?.map((item: any) => (
                      <TabPanel key={item?.category_id}>
                        <div className={styles.img}>
                          <NextImage src="/images/menu.jpg" alt="" />
                        </div>
                        <h2>{item.title}</h2>
                        {/* <div className={styles.divider}></div> */}
                        {item?.data?.map((subItem) => (
                          <div
                            key={subItem?.id}
                            className={styles.inner_wrapper}
                          >
                            <div className={styles.list}>
                              <div className={styles.list_wrapper}>
                                <h3>{subItem?.title}</h3>
                                <div className={styles.item_divider}></div>
                                <h4>${subItem?.price}</h4>
                              </div>
                            </div>
                          </div>
                        ))}
                      </TabPanel>
                    ))}
                  </div>
                </div>
              </Tabs>
            ) : (
              <div className="text-center py-5" style={{ color: "#fff" }}>
                <h1>No data found</h1>
              </div>
            )}
          </Container>
        </section>
      </main>
      {/* <section className={styles.main}>
        |
        <Container>
          <div className={styles.order}>
            <h2>Menus</h2>
            <h5>
              Lorem ipsum dolor sit amet consectetur adipiscing elit ugue quam
              diam vitae velit bibendum elementum eget non vivamus volutpat odio
              cras vestibulum purus aliquam.
            </h5>
          </div>
        </Container>
      </section>
      <section className={styles.menus}>
        <Container>
          <Row className={styles.menuRow}>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish1.png" />
              <div className={styles.content}>
                <h4>SMALLS + SHARING</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish2.png" />
              <div className={styles.content}>
                <h4>SUSHI</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish3.png" />
              <div className={styles.content}>
                <h4>SALADS</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish4.png" />
              <div className={styles.content}>
                <h4>SANDWICHES + BURGERS</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish5.png" />
              <div className={styles.content}>
                <h4>MAINS</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish6.png" />
              <div className={styles.content}>
                <h4>STEAK</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>

            <Col xl={3} md={4}>
              <NextImage src="/images/dish7.png" />
              <div className={styles.content}>
                <h4>SWEETS</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish8.png" />
              <div className={styles.content}>
                <h4>SMOOTHIE DRINKS</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
            <Col xl={3} md={4}>
              <NextImage src="/images/dish9.png" />
              <div className={styles.content}>
                <h4>Soft Drinks</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing adipiscing
                  adipiscing.
                </p>
                <h5>
                  <a href="#">View Menu</a>
                </h5>
              </div>
            </Col>
          </Row>
        </Container>
      </section> */}
      <Footer />
    </>
  );
}
