import { more, boto3 } from './more'
export type Quiz = { q: string; options: string[]; answer: number; answers?: number[]; why: string }
export type Lesson = {
  id: string; title: string; category: string; level: 'Beginner' | 'Intermediate'; minutes: number
  what: string; why: string; how: string[]; cli: string; security: string[]; cost: string; boto3?: string
  mistakes: string[]; quiz: Quiz[]; summary: string; docs: string
}
const base: Lesson[] = [
{ id: 'iam', title: 'IAM: who can do what', category: 'Security', level: 'Beginner', minutes: 10,
  what: 'AWS Identity and Access Management (IAM) controls who is authenticated and what they are authorized to do in your AWS account.',
  why: 'Every AWS request must be allowed or denied. Without a permission system, anyone with access could change or delete anything.',
  how: ['Principals (users, roles) make requests.', 'Policies are JSON documents listing allowed or denied actions on resources.', 'By default everything is denied; an explicit Deny always wins over Allow.', 'Roles give temporary credentials to people, services and workloads.'],
  cli: 'aws iam list-users\naws iam get-policy --policy-arn arn:aws:iam::aws:policy/ReadOnlyAccess',
  security: ['Turn on MFA for the root user and stop using root for daily work.', 'Grant least privilege: only the actions a task needs.', 'Prefer roles with temporary credentials over long-lived access keys.'],
  cost: 'IAM itself has no charge; mistakes in permissions are what cost you.',
  mistakes: ['Attaching AdministratorAccess to everything.', 'Committing access keys to a Git repository.'],
  quiz: [{ q: 'A policy has both Allow and an explicit Deny for the same action. What happens?', options: ['Allow wins', 'Deny wins', 'The newest statement wins'], answer: 1, why: 'An explicit Deny always overrides any Allow.' }],
  summary: 'IAM = identities + policies. Start from deny, grant the minimum, use roles.',
  docs: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html' },
{ id: 's3', title: 'Amazon S3: object storage', category: 'Storage', level: 'Beginner', minutes: 10,
  what: 'Amazon S3 stores objects (files plus metadata) in buckets and scales without you managing disks.',
  why: 'Apps need cheap, durable storage for images, backups, logs and static sites that is reachable over HTTPS.',
  how: ['A bucket has a globally unique name in one Region.', 'Each object has a key (its path-like name).', 'Storage classes trade price against access speed.', 'Versioning keeps older copies of overwritten or deleted objects.'],
  cli: 'aws s3 mb s3://my-unique-bucket-name\naws s3 cp notes.txt s3://my-unique-bucket-name/\naws s3 ls s3://my-unique-bucket-name',
  security: ['Keep Block Public Access on unless you truly need public content.', 'Use bucket policies and IAM for access, and enable encryption.'],
  cost: 'You pay for storage, requests and data transferred out. Lifecycle rules can move old data to cheaper classes.',
  mistakes: ['Making a bucket public by accident.', 'Forgetting that S3 is not a file system: no real folders or in-place edits.'],
  quiz: [{ q: 'Which setting best protects against accidentally public buckets?', options: ['Versioning', 'Block Public Access', 'Lifecycle rules'], answer: 1, why: 'Block Public Access overrides policies and ACLs that would expose data.' }],
  summary: 'S3 = durable object storage in buckets; secure by default, tune cost with storage classes.',
  docs: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html' },
{ id: 'ec2', title: 'Amazon EC2: virtual servers', category: 'Compute', level: 'Beginner', minutes: 12,
  what: 'Amazon EC2 gives you resizable virtual machines (instances) running in AWS data centers.',
  why: 'Some workloads need full control of the operating system, or software that does not fit serverless.',
  how: ['An AMI is the template (OS and software) an instance starts from.', 'The instance type sets CPU, memory and network.', 'Security groups act as a virtual firewall.', 'EBS volumes provide the instance disks.'],
  cli: 'aws ec2 describe-instances\naws ec2 describe-security-groups',
  security: ['Open SSH (port 22) only to your own IP, or use Session Manager.', 'Attach an IAM role instead of storing keys on the instance.'],
  cost: 'Billed while an instance runs (per second on most Linux types). Stop or terminate unused instances; stopped instances still pay for EBS storage.',
  mistakes: ['Leaving instances running after practice.', 'Opening 0.0.0.0/0 to administrative ports.'],
  quiz: [{ q: 'What defines an instance\'s CPU and memory?', options: ['AMI', 'Instance type', 'Security group'], answer: 1, why: 'The instance type determines compute, memory and network capacity.' }],
  summary: 'EC2 = rentable VMs. Pick an AMI and type, lock down the security group, shut down what you do not use.',
  docs: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html' },
{ id: 'vpc', title: 'Amazon VPC: your private network', category: 'Networking', level: 'Intermediate', minutes: 14,
  what: 'A Virtual Private Cloud (VPC) is a logically isolated network you define inside AWS.',
  why: 'You need control over IP ranges, which resources face the internet, and how traffic flows between tiers.',
  how: ['A VPC has a CIDR range such as 10.0.0.0/16.', 'Subnets split it across Availability Zones; public ones route to an internet gateway.', 'Private subnets reach the internet outward through a NAT gateway.', 'Security groups (stateful) and network ACLs (stateless) filter traffic.'],
  cli: 'aws ec2 describe-vpcs\naws ec2 describe-subnets --filters Name=vpc-id,Values=vpc-0123456789abcdef0',
  security: ['Keep databases in private subnets.', 'Use security groups that reference other security groups rather than wide CIDRs.'],
  cost: 'A VPC is free, but NAT gateways bill hourly plus per GB and are a common surprise charge.',
  mistakes: ['Overlapping CIDR ranges that block later peering.', 'Putting everything in public subnets.'],
  quiz: [{ q: 'What makes a subnet "public"?', options: ['It has a route to an internet gateway', 'It has a NAT gateway', 'It is in the first AZ'], answer: 0, why: 'A public subnet\'s route table sends internet traffic to an internet gateway.' }],
  summary: 'VPC = your network. Public subnets face the internet; keep data tiers private.',
  docs: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html' },
]

export const lessons: Lesson[] = [...base, ...more].map(l => ({ ...l, boto3: boto3[l.id] }))
