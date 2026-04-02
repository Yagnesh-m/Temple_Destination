

const Hero = ()=>{
    let url='https://imgs.search.brave.com/XNLm3rp9flFHdaOTncMeE651nK3IX_IzSiBVtuN8bl0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudHJhdmVsYW5k/bGVpc3VyZWFzaWEu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy9z/aXRlcy8yLzIwMTkv/MDUvMzAxMjI0MDIv/YnJpaGFkaXN2YXJh/LXRlbXBsZS5qcGc'
    return(
        <div className="h-screen bg-cover flex items-center flex-col justify-center mt-20" style={{ backgroundImage: `url(${url})`}}>
            <h1 className="text-4xl font-bold mb-4">Welcome to Temple Destination</h1>
            <p className="text-lg text-black">Discover the most beautiful temples around you</p>
        </div>
    )
}
export default Hero