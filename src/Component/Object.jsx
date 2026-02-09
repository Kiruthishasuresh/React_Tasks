import bird_img from '../assets/bird_img.jpg'
import '../App.css'
function Object() {
  const bird = { bird_name: "Diederik Cuckoo" ,
    pic:bird_img,
    desc:"The Diederilk Cuckoo is a species of cuckoo in the family Cuculidae. It is found in Africa south of the Sahara."
  };
  return (
    <div className='container' >
      <center>BIRD OF THE DAY</center>
      <br/>
      <img src={bird.pic} width="300" height="200" />
      <br/>NAME:<p>{bird.bird_name}</p>
      <p>DESC:{bird.desc}</p>

    </div>
  );
}

export default Object;
