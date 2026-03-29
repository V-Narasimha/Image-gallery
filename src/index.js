import ReactDOM from 'react-dom/client';
import Navbar from './component/navbar';
import ImageContainer from './component/image-container';
import "./style.css"
import one from "./asset/image/image.png"
import two from "./asset/image/two.webp"
import three from "./asset/image/three.jpg"
import four from "./asset/image/four.jpg"
import five from "./asset/image/five.jpg"
import six from "./asset/image/six.png"
import seven from "./asset/image/seven.avif"
import eight from "./asset/image/eight.jpg"
import nine from "./asset/image/nine.jpg"
import ten from "./asset/image/ten.jpg"

const root = ReactDOM.createRoot(document.getElementById('root'));
var arr=[{img:one,cnt:"doggy"},
  {img:two,cnt:"puppy"},
  {img:three,cnt:"german"},
  {img:four,cnt:"Beagle"},
  {img:five,cnt:"Doggy"},
  {img:six,cnt:"Sweety"},
  {img:seven,cnt:"Melody"},
  {img:eight,cnt:"Leo"},
  {img:nine,cnt:"Rayan"},
  {img:ten,cnt:"Das"},
  {img:one,cnt:"Choclate"},
  {img:two,cnt:"Brownie"},
  {img:three,cnt:"German"},
  {img:four,cnt:"Kanni"},
  {img:five,cnt:"Kombai"},
  {img:six,cnt:"Chippiparai"},
  {img:seven,cnt:"Pug"},
  {img:eight,cnt:"Shitzu"},
  {img:nine,cnt:"Lab"},
  {img:ten,cnt:"Golden Retriver"}
]
root.render(
  <>
  <Navbar></Navbar>
  <div className="container">
    {
    arr.map(function(item){
     return <ImageContainer img={item.img} cnt={item.cnt} ></ImageContainer>
    })
  }
  </div>
  </>
)