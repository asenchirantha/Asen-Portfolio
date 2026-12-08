import Image, { type StaticImageData } from 'next/image';
import behanceIcon from 'simple-icons/icons/behance.svg';
import dribbbleIcon from 'simple-icons/icons/dribbble.svg';
import figmaIcon from 'simple-icons/icons/figma.svg';
import framerIcon from 'simple-icons/icons/framer.svg';
import gitIcon from 'simple-icons/icons/git.svg';
import githubIcon from 'simple-icons/icons/github.svg';
import javascriptIcon from 'simple-icons/icons/javascript.svg';
import nextIcon from 'simple-icons/icons/nextdotjs.svg';
import nodeIcon from 'simple-icons/icons/nodedotjs.svg';
import pythonIcon from 'simple-icons/icons/python.svg';
import reactIcon from 'simple-icons/icons/react.svg';
import tailwindIcon from 'simple-icons/icons/tailwindcss.svg';
import typescriptIcon from 'simple-icons/icons/typescript.svg';

type BrandMarkProps = {
  name: string;
  variant?: 'inline' | 'tile';
};

const icons: Record<string, StaticImageData> = {
  behance: behanceIcon,
  dribbble: dribbbleIcon,
  figma: figmaIcon,
  framer: framerIcon,
  git: gitIcon,
  github: githubIcon,
  javascript: javascriptIcon,
  nextdotjs: nextIcon,
  nodedotjs: nodeIcon,
  python: pythonIcon,
  react: reactIcon,
  tailwindcss: tailwindIcon,
  typescript: typescriptIcon
};

const aliases: Record<string, string> = {
  js: 'javascript',
  next: 'nextdotjs',
  nextjs: 'nextdotjs',
  node: 'nodedotjs',
  nodejs: 'nodedotjs',
  reactjs: 'react',
  tailwind: 'tailwindcss',
  ts: 'typescript'
};

const letterMarks: Record<string, string> = {
  adobeillustrator: 'Ai',
  adobephotoshop: 'Ps',
  behance: 'Bē',
  dribbble: 'D',
  linkedin: 'in',
  photoshop: 'Ps',
  illustrator: 'Ai'
};

function normalize(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export default function BrandMark({ name, variant = 'tile' }: BrandMarkProps) {
  const normalized = normalize(name);
  const icon = icons[aliases[normalized] ?? normalized];
  const letterMark = letterMarks[normalized] ?? name.trim().slice(0, 2).toUpperCase();

  if (variant === 'inline') {
    return (
      <span
        aria-hidden="true"
        className="brand-mark inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 p-1.5 text-[10px] font-bold text-white transition group-hover:bg-white/15"
      >
        {icon
          ? <Image src={icon} alt="" width={24} height={24} unoptimized className="brand-icon h-full w-full" />
          : letterMark}
      </span>
    );
  }

  return (
    <div className="tool-logo-tile group flex h-full min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 text-center transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]">
      <span
        aria-hidden="true"
        className="brand-mark flex h-10 w-10 items-center justify-center text-3xl text-slate-200 transition group-hover:scale-110"
      >
        {icon
          ? <Image src={icon} alt="" width={32} height={32} unoptimized className="brand-icon h-8 w-8" />
          : <span className="text-xl font-bold tracking-tight">{letterMark}</span>}
      </span>
      <span className="text-sm font-medium text-slate-300 transition group-hover:text-white">{name}</span>
    </div>
  );
}
