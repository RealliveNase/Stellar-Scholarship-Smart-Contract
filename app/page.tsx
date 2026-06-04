import {MvpConsole} from '@/components/MvpConsole';
import {project} from '@/data/project';
import {paymentPolicy} from '@/lib/agentic-payments';
import {standards} from '@/lib/standards';
import {zkPolicy} from '@/lib/zk';
export default function Page(){return <MvpConsole project={project} paymentPolicy={paymentPolicy} standards={standards} zkPolicy={zkPolicy}/>;}
