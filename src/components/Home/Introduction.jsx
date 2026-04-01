
import '../Style/HomePage/Introduction.scss'
import { PointerHighlight } from "../ui/pointer-highlight";
import {  FollowerPointerCard } from '../ui/following-pointer';
import AcademicCarousel from './AcademicCarousel';
import { Link } from 'react-router-dom';

function ChooseUs() {

    return (
      <>
      
        <section className="choose-section">
         
          <div className="welcome">
               <h2 className="flex flex-wrap-nowrap items-center gap-1">
  Welcome To <PointerHighlight rectangleClassName=" p-8 rounded dark:border-neutral-600"
        pointerClassName="text-yellow-500">Durgalaxmi</PointerHighlight>
         
</h2>
                <p>Durga Laxmi Secondary School (est. 2030 BS) is a public community educational institution established to serve the growing academic needs of Attariya and the surrounding region. It currently offers classes from Nursery through Grade 12 and operates its pre-primary, basic, and secondary levels under a single administrative structure.</p>
                <button><Link to="/about/Introduction/Overview/">Read More</Link></button>

               
      {/* <div className="Academic">
                <h2>Academic Programs</h2>
                <p>Our academics emphasize quality education, moral values, and continuous growth, guiding students from their early years through secondary schooling.</p> */}

                {/* <div className="cards">
       

                   
                    <div className="card">
                        <img src="src/assets/images/card.png" alt="img" />
                        <div className="card-footer">
                            <h3>Primary Level</h3>
                            <button><a href="#">Read More</a></button>
                        </div>
                    </div>
                   
                    
                    <div className="card">
                        <img src="src/assets/images/card.png" alt="img" />
                        <div className="card-footer">
                            <h3>Primary Level</h3>
                            <button><a href="#">Read More</a></button>
                        </div>
                    </div>
                    <div className="card">
                        <img src="src/assets/images/card.png" alt="img" />
                        <div className="card-footer">
                            <h3>Primary Level</h3>
                            <button><a href="#">Read More</a></button>
                        </div>
                    </div>
                    <div className="card">
                        <img src="src/assets/images/card.png" alt="img" />
                        <div className="card-footer">
                            <h3>Primary Level</h3>
                            <button><a href="#">Read More</a></button>
                        </div>
                    </div>
                </div> */}
                {/* <div className="AcademicSlider">

                </div> */}

            </div>           
       
        </section>
         <AcademicCarousel/>
        </>
    );
}

export default ChooseUs;


// const blogContent = {
//   slug: "amazing-tailwindcss-grid-layouts",
//   author: "Manu Arora",
//   date: "28th March, 2023",
//   title: "Amazing Tailwindcss Grid Layout Examples",
//   description:
//     "Grids are cool, but Tailwindcss grids are cooler. In this article, we will learn how to create amazing Grid layouts with Tailwindcs grid and React.",
//   image: "src/assets/images/card.png",
//   authorAvatar: "src/assets/images/card.png",
// };


// const TitleComponent = ({
//   title,
//   avatar,
// }) => (
//   <div className="flex items-center space-x-2">
//     <img
//       src={"src/assets/images/card.png"}
//       height="40"
//       width="40"
//       alt="thumbnail"
//       className="rounded-full border-1 border-white"
//     />
//     <p>{title}</p>
//   </div>
// );

