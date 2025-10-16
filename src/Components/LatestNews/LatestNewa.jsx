import Marquee from "react-fast-marquee";


const LatestNewa = () => {
    return (
        <div className="flex items-center p-3 gap-5 bg-base-200 mt-5 w-11/12 mx-auto">
            <p className="bg-amber-600 text-base-200 p-2 ">Latest</p>
        
            <Marquee speed={50} pauseOnHover={true}>
                <p className="font-medium text-xl">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi commodi officia perferendis facilis, porro nulla sit nostrum a vitae animi? Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat deserunt beatae nihil optio labore tenetur facilis unde aspernatur perspiciatis omnis saepe exercitationem inventore maiores voluptatum, iure possimus doloremque laborum porro cumque nostrum distinctio architecto totam! Doloremque enim necessitatibus illum voluptates distinctio ullam suscipit error accusamus perferendis? Quis ullam earum tempore eaque cupiditate excepturi placeat aut cum. Iusto distinctio blanditiis temporibus animi quod ullam reiciendis voluptates natus hic maxime sint vel quia quae molestiae, esse unde error tenetur? Vel, magni. Assumenda corporis nam error maiores, sunt officia id vero consequatur deleniti? Fugit tempora cum, culpa deserunt architecto quod voluptatum dolore nam!</p>
            </Marquee>
        </div>
    );
};

export default LatestNewa;