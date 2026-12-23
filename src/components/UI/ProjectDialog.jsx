import { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { Artwork } from './Artwork';
import { Button } from './Button';
import { trackEvent } from '../../utils/analytics';

export function ProjectDialog({ project, onClose, inquire }) {
  const dialog = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const element = dialog.current;
    element.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = oldOverflow;
      element.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  function handleCreate() {
    const contactSection = document.getElementById('contact');
    inquire(project.services);
    onClose();
    trackEvent('project_inquiry_click', {
      project: project.id || project.brand,
    });
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', '#contact');
    }
  }

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="project-title"
    >
      <div className="dialog-content">
        <button
          className="dialog-close icon-button"
          onClick={onClose}
          aria-label="Close project"
        >
          <X />
        </button>
        {project.video ? (
          <video
            className="project-video"
            controls
            playsInline
            preload="metadata"
            poster="/images/ai-video-poster.jpg"
            aria-label={`Cresgrow AI video featuring ${project.brand}`}
            aria-describedby="video-description"
          >
            <source
              src={project.video}
              type="video/mp4"
              onError={() => setVideoFailed(true)}
            />
            Your browser does not support this video.{' '}
            <a href={project.video}>Open the AI video</a>.
          </video>
        ) : (
          <Artwork type={project.visual} />
        )}
        <div className="dialog-copy">
          {videoFailed && (
            <p role="status">
              The video could not load.{' '}
              <a className="text-link" href={project.video}>
                Open the video directly <ArrowUpRight size={16} />
              </a>
            </p>
          )}
          <div className="eyebrow">
            {project.video
              ? 'AI VIDEO / OUR WORK'
              : `INDEPENDENT CONCEPT / ${project.brand}`}
          </div>
          <h2 id="project-title">{project.title}</h2>
          <p>{project.summary}</p>
          <p id={project.video ? 'video-description' : undefined}>
            <strong>
              {project.video ? 'About the film' : 'The exploration'}
            </strong>
            <br />
            {project.deliverables}
          </p>
          {!project.video && (
            <p className="concept-disclaimer">
              Self-initiated creative exploration. Not commissioned client work
              or a claim of campaign results.
            </p>
          )}
          <Button variant="dark" onClick={handleCreate}>
            Create something like this <ArrowUpRight size={18} />
          </Button>
        </div>
      </div>
    </dialog>
  );
}
