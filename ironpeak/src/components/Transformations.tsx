const stories = [
  {
    name: "Vikram",
    memberSince: "Member Since 2022",
    quote:
      '"Lost 15kg of fat and gained 8kg of muscle in 6 months. The trainers at IronPeak are on another level."',
    before:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDSY2aATN8qsnHljAIQyrVTNr6Lx4m0YOKDTU-M2N1WZv57wZqwBwkDT3c1Y_n6Bh6hsWHICxWgoOf5yOC0OyDlcFkrYOg-obFZs_fuaEhJgPEJ0xOImYP_iKmnjhcx9kMwmA7LjtzBvvUSQmUXriiahK3JzJylGa7QXuaPIbzW7VG0kbwvfL-psO9n1qxxtDIHuEPWYxGV2AR_1o7kdNxxk89Pz0vi4dJN6V9aZlEqBJTe4_98ae-TqlR2bQlInkvofd4FEZ3qqnGO",
    after:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuATA8gcXr3kiVPnMEv_KZHBmwGlMxB-k6iQGq8h9FoJqiL3qUqGwmaLMgGmXDfBjszswJGFkGwrCC0TVK71y1R7Beu5n3jcpXYl_P1028Mn5GWUefpUcBzcAtQYLj2OPovQhJakVULPX1Kk7MVdztTtywsbbYz3oxPsyXNAVUXZsFl3_NwbSozDK7SAgB9x_tFkafZ8z9XYegVR7ujpWE-ZayOvrnyZuKVQMZCurV6_NY0oTl_1gD4BwNSZ8ms45JpKk4ICWJ",
  },
  {
    name: "Sneha",
    memberSince: "Member Since 2023",
    quote:
      '"The community atmosphere keeps me coming back. I\'ve never felt stronger or more energetic."',
    before:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD6osCOpK7mziEYYut23SQOaGv8OZCsYXD876YhAghKvBQgtd23Oo4Pw_DRTcZBCBBKOnnkHvCJFzhpiik4I0tmqJ5eqBYe5ps1Z44nQlG5gXcCQm59ga6LZQNGTf1OEz8YmLX5kRh9QF-Wm-19IJxfKg7fngxFzVzsxB4T6EnRTCgNnZM7XszTDcBztFVOue0Ks_JhgNc7tDhtgcdT0i4BoM4naLDMropclSe_TRksDICrwsHsYXnQ794ylhKXEjgBj9IUCfIXBU",
    after:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJdtUNHMK1qrzWnHvlbyUfmg5B9th8rj1AJ4LYtpiZ-4uPZjss28AB-5IlmtEFPM4GtIi0XCdJF-yA2ydN402MPSaAT4PZ3_BcZI1RlriLsSwnQyaSZEC-03w4FMrAUnPFC-q29mZV6ggFIZZxl5PRBKDk_3Cds9TcpeglOS-BXnJOrRc_j15rsFwAK2RTLgUa_i1CmqdzFzwSo37EkETJIXFt7HpWD9PqZOGg3UoEP5m56we3niLruLANvWwZQNLsCS67nNvWf6wq",
  },
  {
    name: "Aditya",
    memberSince: "Member Since 2021",
    quote:
      '"IronPeak isn\'t just a gym; it\'s a temple of discipline. The strength program transformed my life."',
    before:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBkMXbKgPQRw5Qmuw1gG1R_4mudxLxTlejc_1J5vieh592LVrvvI6fx9U5BwFrN68ur0BchhfhOY4sRTJ9H2lTpM68X0JXJvNXn3TBSjY2h-obnelozUZkiciq1ihaLKttprS59FKIBgZDt4wbWoJ2fcCRGSgTvG4KR_nbWTINAqlhfcl86bs2FehngTFGNE8_DQ5TOC9NIZpmE8ScdrNQCIQEQzQRp7KxtFTD7jNbsnDIb3atBXlUJSuXzxKUTUnTWzTHsSQZqisbo",
    after:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCVpGO462hF8QW2LWpyIE4jX2s7DvsT4gUPsrBCllTUgq5QY9esKIcDIS_14tiB_3yt5QJaH-doMMLR4LVEb7LDqAeFIifFrD_Chur0zDHzvBQLAaTN_ObaTck3485tbmA_cMDBsHydagteXR5gt48rci1dFdWS8cw5dd_330uwLk0CwMJjbRsTk2XDmna8KX1NPZ7MQ-_kSStKbHv5ub6B9RZbdjs-KzE4Qq33Bog5QE2D7P4E1mEgxAjpWYD6L_CkcBNDfZ5O_Uf1",
  },
];

export default function Transformations() {
  return (
    <section className="bg-surface-container-lowest overflow-hidden py-24">
      <div className="mx-auto max-w-7xl mb-16 px-6 text-center">
        <h2 className="mb-4 font-headline text-5xl font-black uppercase tracking-tighter md:text-7xl">
          Transformation Stories
        </h2>
        <p className="font-label text-sm uppercase tracking-widest text-on-surface-variant">
          Hard work pays off
        </p>
      </div>
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-12 md:grid-cols-3 px-6">
        {stories.map((story) => (
          <div key={story.name} className="space-y-6">
            <div className="grid grid-cols-2 gap-2 bg-surface-container-high p-2">
              <img
                src={story.before}
                alt={`Before ${story.name}`}
                className="aspect-square object-cover"
              />
              <img
                src={story.after}
                alt={`After ${story.name}`}
                className="aspect-square border-l-2 border-primary object-cover"
              />
            </div>
            <div className="flex gap-1 text-primary">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              ))}
            </div>
            <p className="italic text-on-surface-variant">{story.quote}</p>
            <h4 className="font-headline font-black uppercase tracking-tight">
              — {story.name}, {story.memberSince}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}
