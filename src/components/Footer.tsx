export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1C1B] text-[#E5E1DA] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F9F6F2]/12">
          {/* Column 1: Brand & 1970 Heritage */}
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl text-[#F9F6F2]">Burleson Monuments</p>
            <p className="mt-3 text-sm text-[#B7B2AA] leading-relaxed max-w-sm">
              Crafting enduring granite memorials, custom botanical carvings, and thoughtful
              family inscriptions in Burleson, Texas since 1970.
            </p>
            <p className="mt-4 text-xs text-[#9C978F]">
              Established 1970 · Serving Johnson & Tarrant Counties
            </p>
          </div>

          {/* Column 2: Studio Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-wide text-[#B7C7BE] mb-3.5">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D2CEC8]">
              <li>
                <a href="#craftsmanship" className="hover:text-[#F9F6F2] transition-colors">
                  Craftsmanship
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#F9F6F2] transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#granite-showcase" className="hover:text-[#F9F6F2] transition-colors">
                  Granite & Carving
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F9F6F2] transition-colors">
                  Inspiration Gallery
                </a>
              </li>
              <li>
                <a href="#story-1970" className="hover:text-[#F9F6F2] transition-colors">
                  Our 1970 Story
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Memorial Forms */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-wide text-[#B7C7BE] mb-3.5">
              Memorial Forms
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D2CEC8]">
              <li>
                <a href="#collections" className="hover:text-[#F9F6F2] transition-colors">
                  Upright Monuments
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#F9F6F2] transition-colors">
                  Slant & Companion
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#F9F6F2] transition-colors">
                  Garden Benches
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#F9F6F2] transition-colors">
                  Bronze & Markers
                </a>
              </li>
              <li>
                <a href="#consultation" className="hover:text-[#F9F6F2] transition-colors">
                  On-Site Date Lettering
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Visit & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-wide text-[#B7C7BE] mb-3.5">
              Visit Our Studio
            </h3>
            <address className="not-italic space-y-2.5 text-sm text-[#D2CEC8]">
              <p>216 East Ellison St.</p>
              <p>Burleson, TX 76028</p>
              <p className="pt-1">
                <a
                  href="tel:8172952662"
                  className="hover:text-[#F9F6F2] transition-colors tabular-nums"
                >
                  817-295-2662
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@burlesonmonuments.com"
                  className="hover:text-[#F9F6F2] transition-colors"
                >
                  info@burlesonmonuments.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9C978F]">
          <p>© {currentYear} Burleson Monuments. All rights reserved.</p>
          <p>216 East Ellison St., Burleson, Texas · Quiet Craftsmanship Since 1970</p>
        </div>
      </div>
    </footer>
  );
}
