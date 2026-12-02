export type ExamQ = { q: string; options: string[]; answer: number; answers?: number[]; why: string; cat: string; ref: string }
const e = (cat: string, ref: string, q: string, options: string[], answer: number, why: string, answers?: number[]): ExamQ => ({ cat, ref, q, options, answer, why, answers })
export const examBank: ExamQ[] = [
e('Security', 'iam', 'What is the best way to give an EC2 instance access to S3?', ['Store access keys on the instance', 'Attach an IAM role', 'Use the root user'], 1, 'Roles supply temporary credentials without stored keys.'),
e('Security', 'iam', 'True or false: the root user should be used for everyday tasks.', ['True', 'False'], 1, 'Protect root with MFA and use an admin user or role daily.'),
e('Security', 'iam', 'Which are IAM best practices?', ['Enable MFA', 'Grant least privilege', 'Share one admin user', 'Avoid long-lived access keys'], 0, 'Shared users remove accountability.', [0, 1, 3]),
e('Security', 'iam', 'Who patches the guest operating system on an EC2 instance?', ['AWS', 'You, the customer'], 1, 'Under the shared responsibility model you manage the guest OS.'),
e('Storage', 's3', 'Which S3 feature keeps older copies of overwritten objects?', ['Versioning', 'Block Public Access', 'Transfer acceleration'], 0, 'Versioning retains prior versions.'),
e('Storage', 's3', 'S3 bucket names must be unique:', ['Within your account', 'Globally across AWS accounts', 'Within a Region only'], 1, 'Bucket names share one global namespace.'),
e('Compute', 'ec2', 'A stopped EC2 instance still incurs charges for:', ['Compute hours', 'Attached EBS volumes', 'Nothing'], 1, 'EBS storage is billed while it exists.'),
e('Compute', 'ec2', 'Security groups are:', ['Stateful', 'Stateless'], 0, 'Return traffic for allowed requests is automatically allowed.'),
e('Networking', 'vpc', 'True or false: network ACLs are stateful.', ['True', 'False'], 1, 'NACLs are stateless; both directions need rules.'),
e('Networking', 'vpc', 'What lets private-subnet instances start outbound connections without being reachable inbound?', ['Internet gateway', 'NAT gateway', 'Route 53'], 1, 'A NAT gateway handles outbound-only access.'),
e('Serverless', 'lambda', 'Lambda billing is based on:', ['Requests and duration', 'Provisioned servers', 'Instance hours'], 0, 'You pay per request and compute time.'),
e('Databases', 'dynamodb', 'Which is generally faster and cheaper for finding items by key?', ['Query', 'Scan'], 0, 'Scan reads the whole table.'),
e('Databases', 'rds', 'RDS read replicas are mainly for:', ['Scaling read traffic', 'Replacing backups', 'Encrypting data'], 0, 'Multi-AZ is the feature aimed at failover.'),
e('Management', 'cloudwatch', 'Which service can alarm when CPU passes 80%?', ['CloudWatch', 'CloudTrail', 'IAM'], 0, 'CloudWatch alarms watch metrics against thresholds.'),
e('DevOps', 'cloudformation', 'A CloudFormation stack is:', ['A deployed instance of a template', 'A type of EC2 instance', 'A VPC'], 0, 'A stack manages the resources a template defines.'),
e('Serverless', 'sqs', 'What holds messages that repeatedly fail processing?', ['Dead-letter queue', 'FIFO topic', 'Standard bucket'], 0, 'A dead-letter queue isolates problem messages.'),
e('Networking', 'route53', 'Route 53 is best described as:', ['A DNS service', 'A CDN', 'A message queue'], 0, 'It resolves names and routes traffic.'),
e('Architecture', 'wellarch', 'An Availability Zone is:', ['One or more data centers within a Region', 'An edge cache location', 'A billing account'], 0, 'Regions contain multiple isolated zones.'),
]
