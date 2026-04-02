import Image from "next/image";

export default function Contact() {
  return (
    <section className="py-24 bg-surface" id="contact">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-headline font-bold text-on-surface mb-8">
            Get In Touch
          </h2>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-fixed rounded-full flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <h4 className="font-bold">Clinic Address</h4>
                <p className="text-on-surface-variant">
                  123, Aesthetic Plaza, RK Salai,
                  <br />
                  Mylapore, Chennai - 600004
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-fixed rounded-full flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <h4 className="font-bold">Phone & Email</h4>
                <p className="text-on-surface-variant">
                  +91 44 2456 7890
                  <br />
                  contact@smilecarechennai.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-fixed rounded-full flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <div>
                <h4 className="font-bold">Working Hours</h4>
                <p className="text-on-surface-variant">
                  Mon - Sat: 09:00 AM - 08:00 PM
                  <br />
                  Sunday: By Appointment Only
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-[400px] rounded-2xl overflow-hidden shadow-inner border border-outline-variant bg-surface-container-highest relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcNQFE5wkcF7ga-nt2oyDCZL468Cpv5of5V24Jscow8HYELPU5l5cvVptbYCw3lp2yAE97YH5kBuPDL9EC8R-ERW_Al9rD4xAkqASjhDO6yGzXm3Yzh_1OPjCN8j5tohNP6ii0ekkeR4__fDIy-DCqYAmJeEZGn71r2gfRv1p-4T9n3c0cXM8UH81VaZk9ue1iqOv7CaeFx0cpXtOmXo4zHsO5paqDm-Ox_zX2y5fyOnnedYXBmu5bKrqaP28Cv0OBoOrjhhGX5Q"
            alt="Map of Chennai location"
            fill
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-4 rounded-xl shadow-xl flex items-center gap-3">
              <div className="w-4 h-4 bg-primary rounded-full animate-pulse" />
              <span className="font-bold text-on-surface">
                Visit Our Clinic
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
