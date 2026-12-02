export const catInfo: Record<string, string> = {
  Compute: 'Virtual servers and code that runs on demand.',
  Storage: 'Durable places to keep objects, files and volumes.',
  Networking: 'Private networks, routing and traffic control.',
  Databases: 'Managed relational and NoSQL data stores.',
  Security: 'Identity, permissions and protecting your account.',
  Serverless: 'Event-driven code and queues with no servers to manage.',
  Management: 'Monitoring, logging and operating what you run.',
  Architecture: 'Design principles for reliable, secure, efficient systems.',
  DevOps: 'Infrastructure as code and repeatable deployments.',
}
export const paths: { title: string; blurb: string; ids: string[] }[] = [
  { title: 'Build your first web app', blurb: 'From access control to servers, storage, networking and data.', ids: ['iam', 'ec2', 's3', 'vpc', 'rds'] },
  { title: 'Go serverless', blurb: 'Functions, NoSQL, queues and visibility.', ids: ['lambda', 'dynamodb', 'sqs', 'cloudwatch'] },
  { title: 'Operate and automate', blurb: 'Watch what runs and define it as code.', ids: ['cloudwatch', 'cloudformation', 'iam'] },
]
