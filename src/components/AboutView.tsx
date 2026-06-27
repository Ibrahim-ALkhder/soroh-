import React from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

export default function AboutView() {
  const values = [
    {
      icon: <i className="fa-solid fa-shield-halved text-accent text-3xl"></i>,
      title: 'النزاهة والموثوقية',
      desc: 'كافة معاملاتنا وتوصياتنا العقارية تخضع لأعلى درجات الشفافية والصدق مع الشركاء والمشترين، ونلتزم بالتشريعات الصادرة عن الهيئة العامة للعقار.'
    },
    {
      icon: <i className="fa-solid fa-trophy text-accent text-3xl"></i>,
      title: 'الريادة والتميز',
      desc: 'نطمح دائماً لتقديم جودة استثنائية في انتقاء العقارات والفلل المتميزة لتكون صروحاً حقيقية تعكس روح الفخامة والجودة الإنشائية.'
    },
    {
      icon: <i className="fa-solid fa-users text-accent text-3xl"></i>,
      title: 'بناء شراكات مستدامة',
      desc: 'نحن لا نبيع عقاراً فحسب، بل نبني علاقات ممتدة من الثقة والمسؤولية الكاملة مع عملائنا ومستثمرينا عبر خدمات إدارة الأملاك والصيانة الفائقة.'
    },
    {
      icon: <i className="fa-solid fa-lightbulb text-accent text-3xl"></i>,
      title: 'الابتكار والحلول الذكية',
      desc: 'نوظف أحدث تقنيات التسويق الرقمي والجولات الافتراضية والذكاء الاصطناعي لتمكين المشترين من العثور على ما يناسبهم بكل سهولة ويُسر.'
    }
  ];

  const team = [
    {
      name: 'م. صالح بن عبد الله الضاحية',
      title: 'المؤسس والمدير التنفيذي',
      desc: 'خبرة عقارية وهندسية تزيد عن ٢٠ عاماً في التقييم والتطوير العقاري بالمملكة.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'أ. ياسر الحربي',
      title: 'مدير قطاع الاستثمار والتطوير',
      desc: 'متخصص في إدارة محافظ وصناديق الاستثمار العقارية وإجراء دراسات الجدوى الاقتصادية للأراضي.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'أ. فهد الدوسري',
      title: 'مستشار المبيعات الإقليمي (المنطقة الشرقية)',
      desc: 'خبير الوساطة والتسويق للمجمعات السكنية والتجارية المغلقة بخبرة تتجاوز ١٢ عاماً.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'أ. ريم العتيبي',
      title: 'أخصائية الشؤون القانونية والتنظيمية',
      desc: 'مسؤولة عن صياغة العقود الموحدة والتحقق من التراخيص والامتثال للوائح الهيئة العامة للعقار.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
    }
  ];

  return (
    <div id="about-view-container" className="pt-24 font-sans">
      
      {/* 1. HERO HEADER */}
      <section className="relative bg-primary text-white py-20 text-right overflow-hidden">
        {/* Animated background overlays */}
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
            alt="صروح الضاحية"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-primary/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/20 border border-accent/40 rounded-full text-accent text-xs font-bold">
              <i className="fa-solid fa-clock-rotate-left"></i>
              <span>تاريخ ممتد من النجاح</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black">قصتنا وراء صروح الضاحية</h1>
            <p className="text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
              تعرف على فريق عملنا، قيمنا الراسخة، ومسيرتنا في بناء جسور متينة من الثقة لخدمة وتطوير القطاع العقاري في المملكة العربية السعودية.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. COMPANY STORY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Rich text on left */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-right"
            >
              <div className="w-16 h-1 bg-accent rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">شريكك العقاري الموثوق في رحلة البناء والاستقرار</h2>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                انطلقت شركة صروح الضاحية للخدمات العقارية برؤية طموحة لمواكبة التطور والنهضة العمرانية الكبرى التي تشهدها المملكة العربية السعودية وتطلعات رؤية ٢٠٣٠. نؤمن بأن العقار هو الاستثمار الأكثر أماناً وأهمية للفرد والعائلة، ولذلك نضع كل ثقل خبرتنا وإمكاناتنا في سبيل مساعدة عملائنا لاتخاذ القرار الاستثماري الصائب.
              </p>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                على مر السنين، تمكنا من خدمة مئات العائلات في الحصول على فلل ومساكن أحلامهم، بالإضافة إلى مرافقة صناديق كبرى وكبار الشخصيات الاستثمارية في إتمام صفقات أراضي ومجمعات تجارية كبرى بمليارات الريالات بكامل الموثوقية والسرية المطلوبة.
              </p>
              <div className="pt-4 flex items-center gap-6 justify-start">
                <div className="text-right">
                  <span className="block text-accent font-black text-3xl font-serif">١٥+</span>
                  <span className="text-gray-400 text-xs font-semibold">سنة خبرة معتمدة</span>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div className="text-right">
                  <span className="block text-accent font-black text-3xl font-serif">٢٠٠+</span>
                  <span className="text-gray-400 text-xs font-semibold">عميل وشريك سعيد</span>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div className="text-right">
                  <span className="block text-accent font-black text-3xl font-serif">٥٠+</span>
                  <span className="text-gray-400 text-xs font-semibold">مشروع عقاري متكامل</span>
                </div>
              </div>
            </motion.div>

            {/* Image on right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-gray-100"
            >
              <img
                src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=800&q=80"
                alt="قصة صروح الضاحية"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
              {/* Animated gold frame badge */}
              <div className="absolute bottom-6 right-6 left-6 bg-white/95 backdrop-blur-sm p-5 rounded-xl border border-accent/20 text-right">
                <span className="block text-primary font-bold text-base">ترخيص الهيئة العامة للعقار</span>
                <span className="block text-accent text-xs font-semibold mt-1">مرخصين ومعتمدين بالرقم الموحد (١٢٠٠٠٢١١٨)</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. VISION & MISSION */}
      <section className="py-20 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Vision card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-10 rounded-2xl bg-primary text-white border border-accent/20 shadow-xl text-right space-y-5"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                <i className="fa-solid fa-eye text-2xl"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-accent">رؤيتنا العقارية</h3>
              <p className="text-secondary text-sm sm:text-base leading-relaxed">
                أن نكون الخيار والاسم الأول الأكثر موثوقية وابتكاراً في تقديم الخدمات والوساطة العقارية الحصرية وإدارة الأملاك في المملكة العربية السعودية، مساهمين بفاعلية في تنظيم وبناء مستقبل عقاري آمن، مستدام، يسهل الوصول إليه لكافة المواطنين والمستثمرين.
              </p>
            </motion.div>

            {/* Mission card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-10 rounded-2xl bg-[#111c47] text-white border border-accent/20 shadow-xl text-right space-y-5"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                <i className="fa-solid fa-rocket text-2xl"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-accent">رسالتنا وقيم عملنا</h3>
              <p className="text-secondary text-sm sm:text-base leading-relaxed">
                تطوير وتمكين القطاع العقاري من خلال تقديم جودة متفوقة وشفافية مطلقة في كافة الصفقات والخدمات، وتوظيف الكفاءات الوطنية المؤهلة تكنولوجياً وفنياً لتسهيل شراء وبناء صروح عائلية واستثمارية ذات قيمة مضافة ومستدامة تحقق الأمان للجميع.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. VALUES SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title="القيم التي توجّهنا"
            subtitle="نلتزم بمجموعة من المبادئ الأخلاقية والمهنية الصارمة التي تشكّل طريقتنا في اتخاذ القرارات وخدمة شركائنا وعملائنا."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-[#F8F9FB] border border-gray-100 hover:shadow-lg transition-all text-right space-y-4"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  {val.icon}
                </div>
                <h4 className="text-gray-900 font-extrabold text-lg">{val.title}</h4>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. TEAM MEMBERS */}
      <section className="py-24 bg-[#F8F9FB] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title="فريق القيادة والخبراء"
            subtitle="نخبة من الكوادر الوطنية المؤهلة وحملة التراخيص العقارية والشهادات الهندسية والمالية الملتزمين بنجاحك."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group text-right flex flex-col"
              >
                {/* Photo with LinkedIn Icon Overlay */}
                <div className="relative h-72 bg-gray-100 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* LinkedIn overlay */}
                  <div className="absolute inset-0 bg-primary/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-12 h-12 rounded-xl bg-accent text-primary flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                    >
                      <i className="fa-brands fa-linkedin-in text-xl"></i>
                    </a>
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="text-gray-900 font-extrabold text-lg group-hover:text-primary transition-colors leading-snug">
                    {member.name}
                  </h4>
                  <p className="text-accent text-xs font-bold mt-1 mb-3">
                    {member.title}
                  </p>
                  <p className="text-gray-400 text-xs leading-relaxed flex-1">
                    {member.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
