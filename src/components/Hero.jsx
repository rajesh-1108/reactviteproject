function Hero(){
    return(
        <section className="bg-gray-100 text-center py-16">
            <img className="mx-auto rounded-lg shadow-lg mt-4" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN8UqY7-OeR_xIC6QkkhtXlfv38yTrnbun9g&s"></img>
            <h2 className="font-bold text-3xl mt-3">Building Amazing UIs With React & Vite</h2>
            <p className="text-gray-600 mt-2">Fast,lightweight,and modern frontend development</p>
            <button className="bg-blue-400 px-6 py-2 rounded-lg hover:bg-blue-600 transition text-white mt-4">Get Started</button>
        </section>
    );

};
export default Hero;