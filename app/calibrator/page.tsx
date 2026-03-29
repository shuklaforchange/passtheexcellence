import CertificateCalibrator from "@/components/ui/tools/CertificateCalibrator";

export const metadata = {
  title: "Certificate Calibrator - Pass The Excellence",
  description: "Calibrate certificate field positions visually",
};

export default function CalibratorPage() {
  return (
    <main className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-8 md:py-12 lg:py-16">
      <div className="w-full max-w-7xl mx-auto">
        <CertificateCalibrator />
      </div>
    </main>
  );
}
