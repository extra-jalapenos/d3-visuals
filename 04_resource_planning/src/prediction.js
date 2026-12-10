import { pastAuditWorklogAnalysis } from "./pastAuditAnalysis.js";
import { loadSteps } from "/00_constants/steps.js"

export class PredictionMap {
	constructor (referenceMap) {
		this.referenceMap = referenceMap
	}

	getAuditsOfType (typeString) {
		return this.referenceMap.has(typeString) ? this.referenceMap.get(typeString) : []
	}

	getAuditsOfTypeAndStatus (typeString, onlyConsistentTimelines = false, status) {
		const result = this.getAuditsOfType(typeString)
			.filter(element => element.cleanedInconsistentTimeline === false)
			.filter(element => element.worklogArray.map(worklog => worklog[0]).includes(status))
		return result
	}
}

const worklogDataRaw = await d3.tsv("/00_constants/data/worklogs.txt")
const auditDataRaw = await d3.tsv("../02_audit_duedates/audits.txt")
const steps = await loadSteps()
const refMap = await pastAuditWorklogAnalysis(worklogDataRaw, auditDataRaw, steps, new Date(2023,1,10))

export const predictionMapInstance = new PredictionMap(refMap).getAuditsOfTypeAndStatus("eeg2009", false, "NB I")
console.log(await predictionMapInstance)
