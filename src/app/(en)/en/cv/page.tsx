import {CvPage} from "../../../cv/CvPage";
import {JsonLd, buildMetadata, cvJsonLd} from "../../../seo";

export const metadata = buildMetadata("en", "cv");

export default function Cv() {
    return (
        <>
            <CvPage lang="en"/>
            <JsonLd id="ld-cv" data={cvJsonLd("en")}/>
        </>
    );
}
