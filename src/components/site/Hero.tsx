import heroImg from "@/assets/updatedImg/header-new.png";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <img
        src={heroImg}
        alt="Sri Chaitanya Schools students banner"
        width={1536}
        height={859}
        className="w-full h-auto object-cover object-center"
      />
    </section>
  );
}
