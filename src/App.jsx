
import './App.css'

function App() {

  return (
    <>
    <header>
        <nav>
      <div className="container">
        <div className="navtop">
          <div className="icons">
            <i class="fa-brands fa-linkedin"></i>
            <i class="fa-brands fa-facebook"></i>
            <i class="fa-brands fa-tumblr"></i>
            <i class="fa-brands fa-youtube"></i>
          </div>
          <div className="navtopinfo">
            <p><i class="fa-solid fa-phone"></i> +223 456 789</p>
            <p><i class="fa-solid fa-arrow-right-from-bracket"></i> example@gmail.com</p>
            <p><i class="fa-solid fa-location-dot"></i> 6391 Elgin St. Celina, Delaware</p>
          </div>
        </div>
        <div className="navbotom">
          <div className="logo">
            <i class="fa-solid fa-download"></i> designer
          </div>
          <ul className="links">
            <li><a href="">Home</a></li>
            <li><a href="">Service</a></li>
            <li><a href="">Projects</a></li>
            <li><a href="">About</a></li>
            <li><a href="">Client</a></li>
            <li><a href="">Contact</a></li>
          </ul>
          <button className='navbotobbuton'>Discuss for Projects</button>
        </div>
      </div>
     </nav>
     <div className="hero">
      <div className="container">
        <div className="heroleft">
          <h1>This is your designer
              <span>Esther Howard</span></h1>
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
            <div className="herobtns">
              <button>Discuss for Projects</button>
              <button>Portfolios <i class="fa-solid fa-arrow-right-long"></i></button>
            </div>
        </div>
        <div className="heroright"> 
            <img src="/imgs/heroimg.svg" alt="" />
        </div>
      </div>
     </div>
    </header>
     <main>
         <section className='specilist'>
          <div className="container">
            <div className="specialisttop">
              <h1>SPECIALITY</h1>
              <h3>My  <span>specialities</span></h3>
              <p className='mewline'>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>

            </div>
            <div className="specialistbotmo">
              <div className="boxs">
                <div className="boxicon">
                  <i class="fa-solid fa-envelope"></i>
                </div>
                    <h3 className='newsemail'>Email marketing</h3>
                    <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>

              </div>

              <div className="boxs">
                <div className="boxicon">
                  <i class="fa-solid fa-store"></i>
                </div>
                    <h3 className='newsemail'>Market analysis</h3>
                    <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>

              </div>
              <div className="boxs">
                <div className="boxicon">
                  <i class="fa-solid fa-chart-line"></i>
                </div>
                    <h3 className='newsemail'>Keyword research</h3>
                    <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>

              </div>
            </div>
          </div>
        </section>
       <section class="aboutme" >
        <div className="container">
          <h1>ABOUT ME</h1>
          <h3>My <span>work process</span></h3>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
           <div className="aboutcards">
            <div className="box">
              <div className="inerbox">
                <h5>Empathize</h5>
          
              </div>
            </div>
            <div className="box">
              <div className="inerbox">
                <h5>Ideate</h5>
          
              </div>
            </div>

            <div className="box">
              <div className="inerbox">
                <h5>Qualitative test</h5>
                  </div>
            </div>

            <div className="box">
              <div className="inerbox">
                <h5>Define</h5>
          
              </div>
            </div>

            <div className="box">
              <div className="inerbox">
                <h5>Prototype</h5>
          
              </div>
            </div>

            <div className="box">
              <div className="inerbox">
                <h5>Quantitative test</h5>
          
              </div>
            </div>
           </div>
        </div>
       </section>
       <section class="serviseability">
        <div className="container">
          <h1>SERVICES  </h1>
          <h2>My <span>other services</span></h2>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
          <div className="servisecards">
            <div className="serivisebox">      
                <img src="imgs/grou[p1.svg" alt=""/>
                <h1 className="digital">Digital branding</h1>
                <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p className="realinfo">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                    <button className="discus">Discuss for Projects <i class="fa-solid fa-arrow-right-long"></i></button>
            </div>

            <div className="serivisebox">      
                <img src="/imgs/group2.svg" alt=""/>
                <h1 className="digital">Creative solutions</h1>
                <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p className="realinfo">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                    <button className="discus">Discuss for Projects <i class="fa-solid fa-arrow-right-long"></i></button>
            </div>

            <div className="serivisebox">      
                <img src="/imgs/group3.svg" alt=""/>
                <h1 className="digital">Digital branding</h1>
                <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p className="realinfo">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                    <button className="discus">Discuss for Projects <i class="fa-solid fa-arrow-right-long"></i></button>
            </div>

            <div className="serivisebox">      
                <img src="/imgs/group4.svg" alt=""/>
                <h1 className="digital">Digital branding</h1>
                <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p className="realinfo">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                    <button className="discus">Discuss for Projects <i class="fa-solid fa-arrow-right-long"></i></button>
            </div>

            <div className="serivisebox">      
                <img src="/imgs/group5.svg" alt=""/>
                <h1 className="digital">Digital branding</h1>
                <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p className="realinfo">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                    <button className="discus">Discuss for Projects <i class="fa-solid fa-arrow-right-long"></i></button>
            </div>

            <div className="serivisebox">      
                <img src="/imgs/group6.svg" alt=""/>
                <h1 className="digital">Digital branding</h1>
                <div className="divlar">
                      <div className="long"></div> 
                      <div className="shorts"></div>
                    </div>
                    <p className="realinfo">Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                    <button className="discus">Discuss for Projects <i class="fa-solid fa-arrow-right-long"></i></button>
            </div>
          </div>
        </div>
       </section>
       <section className="portifolo">
        <div className="container">
          <h1 className='portofoli'>PORTFOLIOS</h1>
          <h3>My <span>completed projects</span></h3>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
          <div className="portoloiocardsimg">
            <div className="portfolioimgs">
              <img src="/imgs/realprojec5.svg" alt="" />
              <img src="/imgs/realproject2.svg" alt="" />
              <img src="/imgs/nextimglate.svg" alt="" />
              <img src="/imgs/realproject3.svg" alt="" />
              <img src="/imgs/realproject4.svg" alt="" />
              <img src="/imgs/realprojectfigma.svg" alt="" />
            </div>
          </div>
        </div>
       </section>
       <section className='recomondatiom'>
        <div className="container">
          <div className="recomandationleft">
            <img src="/imgs/girlsimg.svg" alt="" />
          </div>
          <div className="recomondationleft">
            <h3>“Service is good and I recommend”</h3>
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
             <p>Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
             <p>Exercitation veniam consequat sunt nostrud amet.Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
             <img src="/imgs/signforrecomondation.svg" alt="" />
          </div>
        </div>
       </section>
       <section className='team'>
        <div className="container">
          <h3>TEAMS</h3>
          <h2>My <span> team members</span></h2>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
          <div className="teamscards">
            <div className="teambox">
              <img src="/imgs/teamone.svg" alt="" />
              <h2>UI & UX Design</h2>
              <h3>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</h3>
            </div>
             <div className="teambox">
              <img src="/imgs/teamstwo.svg" alt="" />
              <h2>UI & UX Design</h2>
              <h3>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</h3>
            </div>

            <div className="teambox">
              <img src="/imgs/teamtrie.svg" alt="" />
              <h2>UI & UX Design</h2>
              <h3>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</h3>
            </div>

            <div className="teambox">
              <img src="/imgs/teamfour.svg" alt="" />
              <h2>UI & UX Design</h2>
              <h3>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</h3>
            </div>
          </div>
        </div>
       </section>
       <section className='message'>
        <div className="container">
          <div className="rows">
            <div className="rowsleft">
              <div className="rowline">
                <i class="fa-solid fa-paper-plane"></i>
              <div className="rowsleftteo">
                <h1>Have any project idea?</h1>
                <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
              </div>
              </div>
            </div>
            <div className="rowsright">
              <button>Contact Now</button>
            </div>
          </div>
        </div>
       </section>
     </main>
     <footer>
      <div className="container">
        <div className="fotertop">
          <div className="footerleftone">
            <img src="/imgs/logo.svg" alt="" />
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
            <div className="fotericons">
              <i class="fa-brands fa-linkedin"></i>
              <i class="fa-brands fa-facebook"></i>
              <i class="fa-brands fa-telegram"></i>
              <i class="fa-brands fa-youtube"></i>
            </div>
          </div>
          <div className="footersecon">
            <h1>Quick link</h1>
            <h2>Home</h2>
            <h2>Service</h2>
            <h2>Projects</h2>
            <h2>About</h2>
            <h2>Client</h2>
            <h2>Contact</h2>
          </div>
          <div className="footerthird">
            <h1>Important</h1>
            <h2>Career</h2>
            <h2>Terms & Conditions</h2>
            <h2>Privacy Policy</h2>
            <h2>Cookies Policy</h2>
            <h2>Social Work</h2>
          </div>
          <div className="footerfour">
            <h1>Contacts</h1>
           <h2><i class="fa-solid fa-phone"></i> +223 456 789</h2>
           <h2> <i class="fa-regular fa-paper-plane"></i> example@gmail.com</h2>
           <h2> <i class="fa-solid fa-location-dot"></i> 6391 Elgin St. Celina, Delaware</h2>
          </div>
        </div>
        <div className="footerbotom">
          <h2>Copyright 2022 | All Rights Reserved</h2>
        </div>
      </div>
     </footer>
    </>
  )
}

export default App
