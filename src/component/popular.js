import two from "../image/c1.jpg"
import three from "../image/c2.jpg"
import four from "../image/c3.jpg"
import five from "../image/c4.jpg"

function Popular() {
    return (
        <div className="recommended">
        <div className="popular">
            <h1 className="popular_title">Most Popular</h1>
            <p className="popular_subtitle">Pick the best fit</p>
            <div className="popular_container">
                <div className="course_card">
                    <img src={two} alt="Course 1" />
                    <h3>
                        2023 Python Data <br />Visulisating Masterclass
                    </h3>
                    <p>Col steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>


                <div className="course_card">
                    <img src={three} alt="Course 2" />
                    <h3>
                        Web Development Bootcamp <br></br>2023|Advance
                    </h3>
                    <p>Col steele</p>
                    <p>3.2 ⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>


                <div className="course_card">
                    <img src={four} alt="Course 3" />
                    <h3>
                        Master UI/UX <br />Designing with Figma
                    </h3>
                    <p>Col steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>



                <div className="course_card">
                    <img src={five} alt="Course 4" />
                    <h3>
                        Basic to Advance Java <br /> Core Training
                    </h3>
                    <p>Col steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>


                <div className="course_card">
                    <img src={three} alt="Course 2" />
                    <h3>
                        Master UI/UX <br />Designing with Figma
                    </h3>
                    <p>Col steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>

                <div className="course_card">
                    <img src={two} alt="Course 1" />
                    <h3>
                        2023 Python Data <br />Visulisating Masterclass
                    </h3>
                    <p>Col steele</p>
                    <p>4.9 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>
                <div class="course_card">
                    <img src={five} alt="Course 4" />
                    <h3>
                        Basic to Advance Java <br /> Core Training
                    </h3>
                    <p>Col steele</p>
                    <p>4.8 ⭐⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>

                <div className="course_card">
                    <img src={three} alt="Course 2" />
                    <h3>
                        Web Development Bootcamp <br></br>2023|Advance
                    </h3>
                    <p>Col steele</p>
                    <p>3.2 ⭐⭐⭐</p>
                    <p>449 <del>1999</del></p>

                </div>


         
         </div>   
         
         </div>
     </div>)

}

export default Popular;