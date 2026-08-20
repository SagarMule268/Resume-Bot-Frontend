import type { StructuredChatResponse } from "../../types/chat";

interface StructuredContentProps {
  response: StructuredChatResponse;
}

const StructuredContent = ({
  response,
}: StructuredContentProps) => {
  switch (response.intent) {
    case "skills":
      return (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {response.skills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="rounded-lg border p-3"
            >
              <p className="font-medium">
                {skill.name}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {skill.category}
              </p>
            </div>
          ))}
        </div>
      );

    case "projects":
      return (
        <div className="mt-3 space-y-3">
          {response.projects.map((project, index) => (
            <div
              key={`${project.name}-${index}`}
              className="rounded-lg border p-4"
            >
              <h4 className="font-semibold">
                {project.name}
              </h4>

              <p className="mt-2 text-sm">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map(
                  (technology) => (
                    <span
                      key={technology}
                      className="rounded-full border px-2 py-1 text-xs"
                    >
                      {technology}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      );

    case "experience":
      return (
        <div className="mt-3 space-y-3">
          {response.experience.map((item, index) => (
            <div
              key={`${item.company}-${index}`}
              className="rounded-lg border p-4"
            >
              <h4 className="font-semibold">
                {item.role}
              </h4>

              <p className="text-sm">
                {item.company}
              </p>

              <p className="mt-2 text-sm">
                {item.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {item.technologies.map(
                  (technology) => (
                    <span
                      key={technology}
                      className="rounded-full border px-2 py-1 text-xs"
                    >
                      {technology}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      );

    case "education":
      return (
        <div className="mt-3 space-y-3">
          {response.education.map((item, index) => (
            <div
              key={`${item.degree}-${index}`}
              className="rounded-lg border p-4"
            >
              <h4 className="font-semibold">
                {item.degree}
              </h4>

              <p className="text-sm">
                {item.institution}
              </p>

              <p className="mt-2 text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      );

    case "learning":
      return (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {response.learning.map((item, index) => (
            <div
              key={`${item.technology}-${index}`}
              className="rounded-lg border p-3"
            >
              <p className="font-medium">
                {item.technology}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      );

    case "general":
      return null;

    default:
      return null;
  }
};

export default StructuredContent;