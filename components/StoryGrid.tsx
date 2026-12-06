import { CLIENT_STORIES, type ClientStory } from "@/lib/content";

interface StoryGridProps {
  stories?: readonly ClientStory[];
}

export function StoryGrid({ stories = CLIENT_STORIES }: StoryGridProps) {
  return (
    <div className="stories">
      {stories.map((story) => (
        <article key={story.name} className="story">
          <q>{story.quote}</q>
          <span className="result">{story.result}</span>
          <div className="who">
            <i aria-hidden="true">{story.initial}</i>
            <div>
              <b>{story.name}</b>
              <small>{story.program}</small>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
