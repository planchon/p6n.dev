import { getBlogPosts } from "@/lib/blog";
import { SITE_URL, site } from "@/lib/site";

// Plain-markdown version of the home page for LLMs and agents
// (https://llmstxt.org). Re-generated at most once an hour, like the page.
export const revalidate = 3600;

export async function GET() {
	const posts = await getBlogPosts();

	const body = `# ${site.name} (${site.handle})

> ${site.description}

Hello, I'm Paul, a software engineer from Biarritz, currently working in Paris at [Voodoo](https://voodoo.io) on [Wizz](https://wizzapp.com), a dating app. I'm a backend & infra engineer: we run a B2C app at very large scale, with 500k daily active users and 5M monthly active users, mostly on MongoDB and Cloud Run.

Before that, I worked on [Stratumn](https://stratumn.com) at [Sia Partners](https://sia-partners.com). I led the engineering team: we optimized the million-LOC codebase, improved the CI/CD, and maintained all our Kubernetes clusters on AWS.

I love going hardcore on subjects, obsessing over details and understanding how things work. In my free time I sail with friends or teach sailing at [Les Glénans](https://www.glenans.asso.fr/), surf, and shoot film with a Canon AE-1.

## Projects

- **Wizz @ Voodoo: backend & infra of a 5M MAU dating app.** I work on user-facing features from the backend side. The app serves 500k DAU and 5M MAU on 7 MongoDB clusters, around ten Redis databases and 60 microservices on Cloud Run. Stack: MongoDB, Redis, Google Cloud Run.
- **[Stratumn](https://stratumn.com): engineering lead on a million LOC platform.** I led the engineering team and drove big projects such as optimization, refactoring and feature creation on the 7-year-old workflow engine. I maintained the AWS infrastructure, 7 EKS clusters, with Terraform and Helm. I worked on improving the tooling around the software, such as the migration to a massive monorepo (refactoring all the CI and developer tooling). Stack: Postgres, PostGraphile, Node.js, Kubernetes (EKS), Terraform, GitLab, Docker, Helm.
- **[BrumeCloud](https://github.com/brumecloud/brume): no-code open source devops platform.** A fully automated devops platform to deploy applications to any cloud provider following best practices. The Vercel or Railway experience, on your own infrastructure. Stack: Rust, DuckDB.
- **[Guide Beaubon](https://beaubon.guide): going-out guide app.** Guide Beaubon finds the restaurants, bars, cafés and shows worth going to in your city, built as an iPhone app with Expo. Above all, an experiment to understand growth. Stack: Expo, React Native.

## Blog

${posts.map((post) => `- [${post.title}](${post.url})`).join("\n")}

## Links

- [Website](${SITE_URL})
- [Blog](${site.links.blog})
- [GitHub](${site.links.github})
- [X / Twitter](${site.links.x})
`;

	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
