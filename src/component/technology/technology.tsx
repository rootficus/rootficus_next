import NextImage from '../Image/NextImage';

export default function Technology({ ...props }) {
  return (
    <section className="rf-technologies">
      <div className="container">
        <div className="head-content">
          <div className="row">
            <div className="col-xl-6">
              <div className="heading">
                <h2>
                  <span>TECHNOLOGIES</span> WE ARE WORKING WITH
                </h2>
                <NextImage src="/images/arrow-down.svg" alt="" />
              </div>
            </div>
            <div className="col-xl-6">
              <p>
                Doing it is possible for most, but only a few can do it
                efficiently, especially when we put into consideration, the
                performance of the app, and the cost and time to develop it.
              </p>
            </div>
          </div>
        </div>
        <div className="frameworks">
          <div className="row align-items-center">
            <div className="col-xxl-3">
              <div className="headding">
                <h3>Frameworks</h3>
              </div>
            </div>
            <div className="col-xxl-9">
              <div className="row">
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/react-nativee.png" alt="" />
                    </div>
                    <h4>React Native</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Android-Studio.png" alt="" />
                    </div>
                    <h4>Android Studio</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Xcode.png" alt="" />
                    </div>
                    <h4>Xcode</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/UIKit.png" alt="" />
                    </div>
                    <h4>UIKit</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Java.png" alt="" />
                    </div>
                    <h4>Java</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="libraries">
          <div className="row align-items-center">
            <div className="col-xxl-3">
              <div className="headding">
                <h3>Libraries</h3>
              </div>
            </div>
            <div className="col-xxl-9">
              <div className="row">
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Retrofit.png" alt="" />
                    </div>
                    <h4>Retrofit</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Glide.png" alt="" />
                    </div>
                    <h4>Glide</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Dagger-2.png" alt="" />
                    </div>
                    <h4>Dagger 2</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/RxJava.png" alt="" />
                    </div>
                    <h4>RxJava</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Gson.png" alt="" />
                    </div>
                    <h4>Gson</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="database">
          <div className="row align-items-center">
            <div className="col-xxl-3">
              <div className="headding">
                <h3>Databases</h3>
              </div>
            </div>
            <div className="col-xxl-9">
              <div className="row">
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/SQLite.png" alt="" />
                    </div>
                    <h4>SQLite</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Room.png" alt="" />
                    </div>
                    <h4>Room</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage
                        src="/images/Firebase-Realtime-Database.png"
                        alt=""
                      />
                    </div>
                    <h4>Firebase Realtime Database</h4>
                  </div>
                </div>
                <div className="col-xxl-2 col-xl-4 col-md-6">
                  <div className="technology">
                    <div className="image">
                      <NextImage src="/images/Realm.png" alt="" />
                    </div>
                    <h4>Realm</h4>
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
