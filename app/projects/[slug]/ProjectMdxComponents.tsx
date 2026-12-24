import Image from "next/image";
import type { ImgHTMLAttributes } from "react";
import ExposureDemo from "../../components/demos/ExposureDemo";
import PreferenceDemo from "../../components/demos/PreferenceDemo";
import TrustDemo from "../../components/demos/TrustDemo";

export const projectMdxComponents = {
  ExposureDemo, PreferenceDemo, TrustDemo,
  img: (props: ImgHTMLAttributes<HTMLImageElement>) => <Image src={typeof props.src === "string" ? props.src : ""} alt={props.alt || "Project figure"} width={1200} height={750} sizes="(max-width: 900px) 100vw, 760px" />,
};
