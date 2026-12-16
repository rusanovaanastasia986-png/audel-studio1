import { ArrowUpRight } from "lucide-react";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { SiteFrame } from "./components/SiteFrame";
import { formatNumber } from "./components/formatNumber";
import { images } from "./content/images";
import { featuredProjects, projects } from "./content/projects";

export default function Home() {
  return (
    <SiteFrame home>
      <Hero slides={featuredProjects} />
      <Studio />
      <ProjectGallery />
      <Philosophy />
      <Services />
      <Contact />
    </SiteFrame>
  );
}

function Studio() {
  return (
    <section id="studio" className="section-pad">
      <div className="section-label">О студии</div>
      <h2 lang="en" data-reveal>
        We design spaces that speak <em>without words.</em>
      </h2>
      <div className="split">
        <img data-reveal loading="lazy" {...images.casaTerra} />
        <div>
          <p>
            AUREL — архитектурная студия. Мы проектируем частные дома и
            интерьеры, в которых пейзаж за окном становится частью повседневной
            жизни.
          </p>
          <p>
            Начинаем с простых вопросов. Куда утром падает первый луч солнца?
            Какой пол приятно чувствовать босыми ногами? Из таких наблюдений
            складывается дом, вплоть до глубины подоконника и рисунка дерева на
            входной двери.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProjectGallery() {
  return (
    <section id="projects">
      <h2 lang="en" data-reveal>
        Selected <em>Projects</em>
      </h2>
      <div className="project-track">
        {projects.map(({ href, name, number, image, category, year }) => (
          <a key={href} href={href}>
            <figure>
              <div className="project-image" data-reveal>
                <img loading="lazy" src={image.src} alt="" />
              </div>
              <figcaption>
                <small>{formatNumber(number)}</small>
                {name}
                <ArrowUpRight />
              </figcaption>
              <p>
                {category} &nbsp; / &nbsp; {year}
              </p>
            </figure>
          </a>
        ))}
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" className="section-pad theme-dark">
      <div className="section-label">Философия</div>
      <h2 lang="en" data-reveal>
        Less noise.
        <br />
        <em>More meaning.</em>
      </h2>
      <div className="split">
        <p>
          Чем меньше деталей в комнате, тем заметнее фактура материалов. Мы
          сохраняем шероховатость камня, даём дереву со временем потемнеть.
          Иногда для орнамента достаточно тени от оконного переплёта.
        </p>
        <img data-reveal loading="lazy" {...images.materials} />
      </div>
    </section>
  );
}
