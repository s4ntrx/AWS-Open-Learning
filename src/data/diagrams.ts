export type DNode = { id: string; label: string; x: number; y: number; info: string; lesson?: string }
export type DEdge = [string, string, string?]
export type Diagram = { id: string; title: string; intro: string; base: { nodes: DNode[]; edges: DEdge[] }; adv: { nodes: DNode[]; edges: DEdge[] } }
const n = (id: string, label: string, x: number, y: number, info: string, lesson?: string): DNode => ({ id, label, x, y, info, lesson })
export const diagrams: Diagram[] = [
{ id: 'three-tier', title: 'Three-tier web app', intro: 'Presentation, application and data layers, each in its own tier.',
 base: { nodes: [
  n('u', 'Users', 0, 100, 'People using a browser or app.'),
  n('lb', 'Load balancer', 200, 100, 'Spreads requests across servers and removes unhealthy ones.'),
  n('web', 'Web tier (EC2)', 400, 100, 'Servers that handle page requests.', 'ec2'),
  n('app', 'App tier (EC2)', 600, 100, 'Servers that run business logic.', 'ec2'),
  n('db', 'Database (RDS)', 800, 100, 'Managed relational database holding the data.', 'rds')],
  edges: [['u', 'lb', 'HTTPS request'], ['lb', 'web'], ['web', 'app', 'calls'], ['app', 'db', 'queries']] },
 adv: { nodes: [
  n('s3', 'S3 static assets', 400, 0, 'Images and files served without loading servers.', 's3'),
  n('asg', 'Auto Scaling group', 400, 220, 'Adds or removes web servers as demand changes.', 'ec2'),
  n('cw', 'CloudWatch', 600, 220, 'Metrics and alarms that also drive scaling.', 'cloudwatch'),
  n('stby', 'RDS standby (Multi-AZ)', 800, 220, 'A copy in another zone that takes over if the primary fails.', 'rds')],
  edges: [['web', 's3', 'static files'], ['asg', 'web', 'adds/removes'], ['app', 'cw', 'metrics'], ['db', 'stby', 'replicates']] } },
{ id: 'vpc', title: 'VPC network', intro: 'A private network with a public and a private subnet.',
 base: { nodes: [
  n('net', 'Internet', 0, 100, 'The public internet.'),
  n('igw', 'Internet gateway', 200, 100, 'Connects the VPC to the internet.', 'vpc'),
  n('pub', 'Public subnet: web server', 400, 50, 'Has a route to the internet gateway.', 'vpc'),
  n('priv', 'Private subnet: database', 400, 200, 'No direct route from the internet.', 'vpc')],
  edges: [['net', 'igw'], ['igw', 'pub', 'routed'], ['pub', 'priv', 'app traffic']] },
 adv: { nodes: [
  n('nat', 'NAT gateway', 200, 250, 'Lets private resources start outbound connections only.', 'vpc'),
  n('rt', 'Route tables', 600, 50, 'Rules deciding where subnet traffic goes.', 'vpc'),
  n('sg', 'Security group', 600, 200, 'Stateful firewall allowing only the ports you open.', 'vpc'),
  n('az2', 'Second AZ subnets', 600, 125, 'Mirror subnets in another zone for availability.', 'vpc')],
  edges: [['priv', 'nat', 'outbound only'], ['nat', 'igw'], ['rt', 'pub', 'routes'], ['sg', 'priv', 'filters'], ['pub', 'az2', 'mirrored']] } },
{ id: 'serverless', title: 'Serverless API', intro: 'A request flows through an API to code and a database with no servers to manage.',
 base: { nodes: [
  n('c', 'Client', 0, 100, 'A web or mobile app.'),
  n('api', 'API Gateway', 200, 100, 'Receives HTTP requests and routes them.'),
  n('fn', 'Lambda function', 400, 100, 'Runs your code on demand.', 'lambda'),
  n('ddb', 'DynamoDB', 600, 100, 'Stores the data.', 'dynamodb')],
  edges: [['c', 'api', 'HTTPS'], ['api', 'fn', 'invokes'], ['fn', 'ddb', 'read/write']] },
 adv: { nodes: [
  n('role', 'IAM execution role', 400, 230, 'Gives the function only the permissions it needs.', 'iam'),
  n('q', 'SQS queue', 400, -30, 'Holds slow work so the API can reply quickly.', 'sqs'),
  n('cw', 'CloudWatch', 600, 230, 'Collects logs and metrics from the function.', 'cloudwatch')],
  edges: [['role', 'fn', 'permissions'], ['fn', 'q', 'offloads work'], ['fn', 'cw', 'logs']] } },
]
