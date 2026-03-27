import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="px-6 py-8 max-w-screen-2xl mx-auto">
      <div className="relative h-[716px] rounded-[2rem] overflow-hidden group">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqYa1T8K5HPxEAAoFi4wf-A_4MeDZxaSHu0DxFLBtWNySACobqD1va4hxYPRbGCWpeaIPRS-FvZNwEogdrnYmdvyqKqGqc2PIhgJ0Kmy08M4UAumcx-70-FFd0elZGJ-UczuEPecDgNY3ZTEY1FHXCtsaCg6gdJ8yLRFveNMKBnVLvGesC_Jni-gQUEv7rcXtoaTRDrYG-0SIubPgdrDC-gxLqCBLUbPX2D5wpyRWXYmAi-m1HJt1AtMPO1YrVCS0vr9hEeZY8Yjc" 
          alt="Regal deep emerald green Anarkali suit"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/70 md:via-black/20 md:to-transparent flex flex-col justify-end p-12 text-white">
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-12 md:p-24 text-white">
            <h1 className="font-headline text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 max-w-2xl leading-[0.9]">
              The Fusion Series 2024: <br/> Tradition & Modernity
            </h1>
            <p className="text-white/90 text-lg mb-8 max-w-xl">Intricate Zardosi meets contemporary silhouettes.</p>
            <div className="flex gap-4 uppercase tracking-widest text-xs font-bold">
              <Link className="bg-gradient-to-br from-primary to-primary-container px-10 py-4 rounded-full text-on-primary editorial-shadow transition-transform active:scale-95" to="/collection">
                Shop Collection
              </Link>
              <Link className="bg-white/20 backdrop-blur-md px-10 py-4 rounded-full text-white border border-white/30 transition-transform active:scale-95" to="/collection">
                Lookbook
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
