// Employee class
class Employee {
  constructor(name, id, position) {
    this.name = name;
    this.id = id;
    this.position = position;
  }

  assignTask(campaign) {
    console.log(`${this.name} is managing the campaign: ${campaign.campaignName}`);
  }

  evaluatePerformance() {
    console.log(`${this.name}'s performance has been evaluated.`);
  }

  // Static member
  static totalEmployees = 0;

  static incrementEmployeeCount() {
    Employee.totalEmployees++;
    console.log(`Total employees: ${Employee.totalEmployees}`);
  }
}

// Campaign class
class Campaign {
  constructor(campaignName, startDate, budget) {
    this.campaignName = campaignName;
    this.startDate = startDate;
    this.budget = budget;
  }

  launchCampaign() {
    console.log(`Campaign "${this.campaignName}" launched!`);
  }

  trackPerformance() {
    console.log(`Tracking performance of campaign "${this.campaignName}"`);
  }

  // Static member
  static totalCampaigns = 0;

  static incrementCampaignCount() {
    Campaign.totalCampaigns++;
    console.log(`Total campaigns: ${Campaign.totalCampaigns}`);
  }
}

// usage
const emp1 = new Employee("Ebube", 101, "Marketing Manager");
Employee.incrementEmployeeCount();

const camp1 = new Campaign("Spring Sale 2026", "2026-04-05", 10000);
Campaign.incrementCampaignCount();

emp1.assignTask(camp1);
camp1.launchCampaign();