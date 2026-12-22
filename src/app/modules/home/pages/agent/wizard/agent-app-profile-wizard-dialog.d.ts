import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { AgentAppProfile } from '@shared/models/agent.models';
import { AgentAppProfileWizardData } from '@home/pages/agent/wizard/agent-app-profile-wizard.component';
export declare function openAgentAppProfileWizard(dialog: MatDialog, data: AgentAppProfileWizardData, disableClose?: boolean): Observable<AgentAppProfile>;
