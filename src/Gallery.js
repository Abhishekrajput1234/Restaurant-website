export default function Gallerypage(){
    return(<>
   <div class="container-fuild bg-light p-3 text-center">

     <h1 class="mt-5"> <span class="text-danger ">Delicious</span><span class="text-secondary"> Moments Captured</span></h1>

  <div class="row p-5 mt-3 justify-content-center">

    <div class="col-md-10">
      <div id="demo" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators">
    <button type="button" data-bs-target="#demo" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#demo" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#demo" data-bs-slide-to="2" aria-label="Slide 3"></button>
     <button type="button" data-bs-target="#demo" data-bs-slide-to="3" aria-label="Slide 4"></button>
  </div>
  <div class="carousel-inner blances">
    <div class="carousel-item active" data-bs-interval="2000">
      <img src="images/png1.jpg" class="d-block w-100" alt="..."/>

      <div class="carousel-caption ">
        <h5>First slide label</h5>
        <p>Some representative placeholder content for the first slide.</p>
      </div>
     
    </div>
    <div class="carousel-item " data-bs-interval="2000">
      <img src="images/png2.jpg" class="d-block w-100" alt=""/>
      <div class="carousel-caption d-none d-md-block">

        <h4>First Slider</h4>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptate sed repellendus officiis consequuntur
         at cumque dignissimosipsum incidunt!</p>

      </div>
    </div>
    <div class="carousel-item" data-bs-interval="2000">
      <img src="images/png3.jpeg" class="d-block w-100" alt=""/>
      <h4>First Slider</h4>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptate sed repellendus officiis consequuntur
         at cumque dignissimosipsum incidunt!</p>
     
    </div>

    <div class="carousel-item" data-bs-interval="2000">
      <img src="images/png4.webp" class="d-block w-100" alt=""/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
    </div>
  </div>
</div>
        

        
  
    
    </>)
}