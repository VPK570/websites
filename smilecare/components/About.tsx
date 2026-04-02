import Image from "next/image";

export default function About() {
  return (
    <section className="py-24 bg-surface" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjgGCZ1ZQ_rhxQ16Q7P_Rae82r-iIYDg2jLzSxISqZIibF7cOcvwG4qo7x-9yXK_npQR7oHPBqu6kHKFDvPqDRqAc2eJGMNtW3Zr6dRfZg_oFG8GXlKJ49QkHn5duLblSkqwgmfWxm4yZ3E3Lj5sZ9KyEms4DiwdLvu-QB3igOHMx6ssKc5CGcamSVwW-UOzgVZG4m-L2J8J9om1GqHwi7iVnBfVC92AGvMp_g5ZrJa1YwnCqakfVB2E_F4Dj3X2kW1I2mKUAV-A"
              alt="Dr. Priya Ramesh, professional dentist portrait"
              width={500}
              height={500}
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="lg:col-span-7">
            <span className="text-primary font-label text-sm font-semibold tracking-[0.1rem] uppercase mb-4 block">
              Meet Your Dentist
            </span>
            <h2 className="text-4xl font-headline font-bold text-on-surface mb-2">
              Dr. Priya Ramesh, BDS, MDS
            </h2>
            <p className="text-primary font-medium mb-6">
              Cosmetic & General Dentistry | 8 Years Experience
            </p>

            <div className="space-y-4 text-on-surface-variant leading-relaxed text-lg">
              <p>
                Dr. Priya Ramesh is dedicated to providing high-quality dental
                care with a gentle touch. She believes that a dental visit
                should be a comfortable experience for everyone.
              </p>
              <p>
                With an MDS in Conservative Dentistry and Endodontics, she
                specializes in restorative procedures and aesthetic smile
                enhancement. Her approach combines advanced technology with a
                personalized touch to ensure every patient leaves with a
                confident smile.
              </p>
            </div>

            <div className="mt-8 flex gap-8">
              <div>
                <div className="text-3xl font-bold text-primary">2.5k+</div>
                <div className="text-sm text-on-surface-variant">
                  Happy Patients
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">12+</div>
                <div className="text-sm text-on-surface-variant">
                  Industry Awards
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
