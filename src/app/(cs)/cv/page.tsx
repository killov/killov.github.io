import {CvPage} from "../../cv/CvPage";
import {JsonLd, buildMetadata, cvJsonLd} from "../../seo";

export const metadata = buildMetadata("cs", "cv");

export default function Cv() {
    return (
        <>
            <CvPage lang="cs"/>
            <JsonLd id="ld-cv" data={cvJsonLd("cs")}/>
        </>
    );
}
