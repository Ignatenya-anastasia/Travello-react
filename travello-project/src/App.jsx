import style from './App.module.scss';
import logo from '../src/image/Travello.svg';
import vector from '../src/image/Vector.svg';
import girl from '../src/image/firstSection/girl.svg';
import firstSecBtnImg from '../src/image/firstSection/btn-img.svg';
import InfoCardCategory from './components/InfoCardCategory';
import category1 from '../src/image/Category/Category1.svg';
import category2 from '../src/image/Category/Category2.svg';
import category3 from '../src/image/Category/Category3.svg';
import category4 from '../src/image/Category/Category4.svg';
import dest1 from '../src/image/Destinations/Dest1.png';
import dest2 from '../src/image/Destinations/Dest2.jpg';
import dest3 from '../src/image/Destinations/Dest3.png';
import navDest from '../src/image/Destinations/Navigation.svg';
import leftBlockInfo1 from '../src/image/BookTrip/LeftBlockInfo1.svg';
import leftBlockInfo2 from '../src/image/BookTrip/LeftBlockInfo2.svg';
import leftBlockInfo3 from '../src/image/BookTrip/LeftBlockInfo3.svg';
import bookTrGirl from '../src/image/BookTrip/BookTrGirl.svg';
import icon1 from '../src/image/BookTrip/icon1.svg';
import icon2 from '../src/image/BookTrip/icon2.svg';
import icon3 from '../src/image/BookTrip/icon3.svg';
import build from '../src/image/BookTrip/building.svg';
import heart from '../src/image/BookTrip/heart.svg';
import overflowImg from '../src/image/BookTrip/overflowImg.svg';
import btnVectorUpp from '../src/image/btnVectorUpp.svg';
import btnVectorBottom from '../src/image/btnVectorBottom.svg';
import secLogo1 from '../src/image/Logos/logo1.png';
import secLogo2 from '../src/image/Logos/logo2.png';
import secLogo3 from '../src/image/Logos/logo3.png';
import secLogo4 from '../src/image/Logos/logo4.png';
import secLogo5 from '../src/image/Logos/logo5.png';
import footerLogo from '../src/image/Footer/footerLogo.svg';
import FooterNav from './components/FoterNav.jsx';


function App() {
  const footerNavFirstArr = ['About', 'Careers', 'Mobile'];
  const footerNavSecondArr = ['Help/FAQ', 'Press', 'Affilates'];
  const footerNavThirdArr = ['Airlinefees', 'Airline', 'Low fare tips'];

  return (
    <div className={style.background}>
      <header className={style['header-container']}>
        <img src={logo}></img>
        <div>
          <div className={style['head-menu']}>
            <p>Hotels</p>
            <p>Flights</p>
            <p>Bookings</p>
            <div className={style['head-btn']}>
              <button>Login</button>
              <button>Sign up</button>
            </div>
            <div className={style['head-leng']}>
              <button>EN <img src={vector}></img></button>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className={style['first-section']}>
          <div className={style['left-part']}>
            <p>Best Destinations around the world</p>
            <h1>Travel, enjoy
              and live a new
              and full life</h1>
              <p className={style['description']}>Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p>
              <div className={style.buttons}>
                <button>Find out more</button>
                <button><div className={style.ball}><img src={firstSecBtnImg}></img></div> Play Demo</button>
              </div>
          </div>
          <img src={girl}></img>
        </section>
        <section className={style['category-section']}>
          <p>CATEGORY</p>
          <h1>We Offer Best Services</h1>
          <div className={style['category-blocks-list']}>
            <InfoCardCategory img={category1} title='Calculated Weather' description='Built Wicket longer admire do barton vanity itself do in it.'></InfoCardCategory>
            <InfoCardCategory img={category2} title='Best Flights' description='Engrossed listening. Park gate sell they west hard for the.'></InfoCardCategory>
            <InfoCardCategory img={category3} title='Local Events' description='Barton vanity itself do in it. Preferd to men it engrossed listening.'></InfoCardCategory>
            <InfoCardCategory img={category4} title='Customization' description='We deliver outsourced aviation services for military customers'></InfoCardCategory>
          </div>
        </section>
        <section className={style['destinations-category']}>
          <p>Top Selling</p>
          <h1>Top Destinations</h1>
          <div className={style['destinations-block-list']}>
            <div className={style['dest-block']}>
              <img src={dest1}/>
              <div className={style.info}>
                <div className={style.upp}>
                  <p>Rome, Italty</p>
                  <p>$5,42k</p>
                </div>
                <div className={style.bottom}>
                  <img src={navDest}/>
                  <p>10 Days Trip</p>
                </div>
              </div>
            </div>
            <div className={style['dest-block']}>
              <img src={dest2}/>
              <div className={style.info}>
                <div className={style.upp}>
                  <p>London, UK</p>
                  <p>$4.2k</p>
                </div>
                <div className={style.bottom}>
                  <img src={navDest} />
                  <p>12 Days Trip</p>
                </div>
              </div>
            </div>
            <div className={style['dest-block']}>
              <img src={dest3}/>
              <div className={style.info}>
                <div className={style.upp}>
                  <p>Full Europe</p>
                  <p>$15k</p>
                </div>
                <div className={style.bottom}>
                  <img src={navDest} />
                  <p>28 Days Trip</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={style['bookTrip-category']}>
          <div className={style['left-part']}>
            <p>Easy and Fast</p>
            <h1>Book your next trip in 3 easy steps</h1>
            <div className={style['left-inform']}>
              <div className={style['block-info']}>
                <img src={leftBlockInfo1} alt="" />
                <div className={style['info-text']}>
                  <h5>Choose Destination</h5>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
                </div>
              </div>
            </div>
            <div className={style['left-inform']}>
              <div className={style['block-info']}>
                <img src={leftBlockInfo2} alt="" />
                <div className={style['info-text']}>
                  <h5>Make Payment</h5>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
                </div>
              </div>
            </div>
            <div className={style['left-inform']}>
              <div className={style['block-info']}>
                <img src={leftBlockInfo3} alt="" />
                <div className={style['info-text']}>
                  <h5>Reach Airport on Selected Date</h5>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
                </div>
              </div>
            </div>
          </div>
          <div className={style['right-part']}>
            <img src={bookTrGirl} className={style['right-img-girl']} />
            <div className={style['right-info']}>
              <p>Trip To Greece</p>
              <div className={style.date}>
                <p>14-29 June</p>
                <div className={style.vector}></div>
                <p>by Robbin joseph</p>
              </div>
              <div className={style.icons}>
                <img src={icon1} alt="" />
                <img src={icon2} alt="" />
                <img src={icon3} alt="" />
              </div>
              <div className={style.people}>
                <div>
                <img src={build} style={{width:'21px', height:'21px'}} />
                <p>24 people going</p>
                </div>
                <img src={heart} style={{width:'26px', height:'24px'}} />
              </div>
              <div className={style['overflow-form']}>
                <img src={overflowImg} alt="" />
                <div className={style['overflow-inform']}>
                  <p>Ongoing</p>
                  <h5>Trip to rome</h5>
                  <p className={style['complet-text']}><span>40% </span> completed</p>
                  <div className={style['complet-vector']}>
                    <div className={style['vector-part']}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={style['testimonials-section']}>
          <div className={style['left-part']}>
            <p>Testimonials</p>
            <h1>What people say about Us.</h1>
          </div>
          <div className={style['right-part']}>
            <div className={style['right-btn']}>
              <img src={btnVectorUpp}/>
              <img src={btnVectorBottom}/>
            </div>
            <div className={style['right-inform']}>
              <p>“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”</p>
              <p className={style.name}>Mike taylor</p>
              <p className={style.city}>Lahore, Pakistan</p>
            </div>
          </div>
        </section>
        <section className={style['logos-section']}>
          <div><img src={secLogo1} alt="" /></div>
          <div><img src={secLogo2} alt="" /></div>
          <div><img src={secLogo3} alt="" /></div>
          <div><img src={secLogo4} alt="" /></div>
          <div><img src={secLogo5} alt="" /></div>
        </section>
        <section className={style['subscribe-section']}>
          <h2>Subscribe to get information, latest news and other interesting offers about Jadoo</h2>
          <div className={style['login-form']}>
            <input type="text" placeholder='Your email'/>
            <button>Subscribe</button>
          </div>
        </section>
      </main>
      <footer className={style['footer-container']}>
        <div className={style['left-part']}>
          <img src={footerLogo}/>
          <p>Book your trip in minute, get full Control for much longer.</p>
        </div>
        <div className={style['footer-menu']}>
          <FooterNav par={footerNavFirstArr} title='Company'></FooterNav>
          <FooterNav par={footerNavSecondArr} title='Contact'></FooterNav>
          <FooterNav par={footerNavThirdArr} title='More'></FooterNav>
        </div>
      </footer>
    </div>
  )
}

export default App
