import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { Card, Dialog, Spinner } from '../';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

type Project = {
  title: string;
  label?: string;
  imageSrc?: string;
  pdfFile?: string;
  download?: { title: string; file: string };
};

type Props = { project: Project };

function PdfPreview({ file }: { file: string }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [previewWidth, setPreviewWidth] = useState(320);

  useEffect(() => {
    const element = previewRef.current;
    if (!element) return;

    const updateWidth = () => {
      setPreviewWidth(Math.min(element.clientWidth, 560));
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={previewRef}
      className='w-full max-w-[560px] mx-auto overflow-hidden rounded-lg border border-slate-200 bg-white'
    >
      <Document
        file={file}
        loading={
          <div className='h-64 flex items-center justify-center'>
            <Spinner />
          </div>
        }
        className='flex items-center justify-center'
      >
        <Page pageNumber={1} width={previewWidth} />
      </Document>
    </div>
  );
}

export function SinplProjectCard({
  project: { label, title, imageSrc, pdfFile, download },
}: Props) {
  const [open, setOpen] = useState(false);
  const [numPages, setNumPages] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageWidth, setPageWidth] = useState(300);

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => {
      if (containerRef.current) {
        setPageWidth(containerRef.current.clientWidth);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [open]);

  return (
    <Card className='bg-white rounded-[3rem] max-w-full'>
      <Card.Title className='text-xl font-bold text-heading'>
        {title}
      </Card.Title>
      <Card.Content className='w-full'>
        <div className='grid grid-cols-1 gap-6'>
          <section className='flex flex-col gap-3'>
            <h4 className='mx-auto w-full max-w-[560px] text-sm font-semibold text-slate-700'>
              Course syllabus
            </h4>
            {pdfFile ? (
              <button
                type='button'
                onClick={() => setOpen(true)}
                aria-label={`Preview ${title} course syllabus`}
                className='group relative w-full rounded-lg transition hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading'
              >
                <PdfPreview file={pdfFile} />
                <span className='absolute inset-0 rounded-lg bg-black/0 transition group-hover:bg-black/10' />
              </button>
            ) : (
              <span className='text-sm text-slate-400 italic'>Coming soon</span>
            )}
          </section>

          {download && (
            <section className='flex flex-col items-center gap-3'>
              <h4 className='mx-auto w-full max-w-[560px] text-sm font-semibold text-slate-700'>
                {download.title}
              </h4>
              <a
                href={download.file}
                download
                aria-label={`Download ${download.title}`}
                className='group relative block w-full rounded-lg transition hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading'
              >
                <PdfPreview file={download.file} />
                <span className='absolute inset-0 rounded-lg bg-black/0 transition group-hover:bg-black/10' />
              </a>
              <a
                href={download.file}
                download
                className='w-fit rounded-lg border border-slate-400 bg-heading px-4 py-2 text-center text-white transition hover:brightness-90'
              >
                Download {download.title}
              </a>
            </section>
          )}

          {imageSrc && (
            <section className='flex flex-col gap-3'>
              <h4 className='mx-auto w-full max-w-[560px] text-sm font-semibold text-slate-700'>
                Project overview
              </h4>
              <div className='w-full max-w-[560px] mx-auto overflow-hidden rounded-lg border border-slate-200 shadow-sm'>
                <img
                  src={imageSrc}
                  alt={`${title} project overview`}
                  className='block w-full h-auto'
                  width={400}
                  height={555}
                />
              </div>
            </section>
          )}
        </div>

        {pdfFile && (
          <Dialog open={open} onClose={() => setOpen(false)}>
            <div
              ref={containerRef}
              className='max-w-[90%] w-full overflow-hidden self-center'
            >
              <Document
                file={pdfFile}
                loading={Spinner}
                onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                className='select-none flex flex-col gap-2'
              >
                {Array.from({ length: numPages }, (_, i) => (
                  <Page key={i + 1} pageNumber={i + 1} width={pageWidth} />
                ))}
              </Document>
            </div>
          </Dialog>
        )}

        {label && (
          <p className='mt-6 text-center font-semibold leading-relaxed text-heading'>
            {label}
          </p>
        )}
      </Card.Content>
    </Card>
  );
}
